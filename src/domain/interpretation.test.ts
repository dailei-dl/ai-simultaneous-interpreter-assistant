import { describe, expect, it } from 'vitest';
import {
  deriveInterpretationMetrics,
  interpretationReducer,
  type InterpretationState
} from './interpretation';

const emptyState: InterpretationState = {
  segments: [],
  corrections: [],
  status: 'idle'
};

describe('interpretationReducer', () => {
  it('adds partial recognition segments in timeline order', () => {
    const state = interpretationReducer(emptyState, {
      type: 'partial',
      segmentId: 'seg-1',
      sourceText: 'Today we are going to talk about latency.',
      startedAtMs: 0
    });

    expect(state.segments).toEqual([
      {
        id: 'seg-1',
        sourceText: 'Today we are going to talk about latency.',
        translatedText: '',
        startedAtMs: 0,
        status: 'recognizing',
        revisionCount: 0
      }
    ]);
  });

  it('marks a segment as translated when Chinese text arrives', () => {
    const withPartial = interpretationReducer(emptyState, {
      type: 'partial',
      segmentId: 'seg-1',
      sourceText: 'The model needs context.',
      startedAtMs: 1200
    });

    const state = interpretationReducer(withPartial, {
      type: 'translation',
      segmentId: 'seg-1',
      translatedText: '模型需要上下文。',
      completedAtMs: 1800
    });

    expect(state.segments[0]).toMatchObject({
      translatedText: '模型需要上下文。',
      completedAtMs: 1800,
      status: 'translated'
    });
  });

  it('revises earlier recognition and translation without changing segment order', () => {
    const translated = [
      {
        type: 'partial' as const,
        segmentId: 'seg-1',
        sourceText: 'The cash is local.',
        startedAtMs: 0
      },
      {
        type: 'translation' as const,
        segmentId: 'seg-1',
        translatedText: '现金是本地的。',
        completedAtMs: 500
      },
      {
        type: 'partial' as const,
        segmentId: 'seg-2',
        sourceText: 'This matters for streaming.',
        startedAtMs: 900
      }
    ].reduce(interpretationReducer, emptyState);

    const state = interpretationReducer(translated, {
      type: 'revision',
      segmentId: 'seg-1',
      correctedSourceText: 'The cache is local.',
      correctedTranslatedText: '缓存位于本地。',
      reason: '术语修正：cash -> cache',
      revisedAtMs: 1400
    });

    expect(state.segments.map((segment) => segment.id)).toEqual(['seg-1', 'seg-2']);
    expect(state.segments[0]).toMatchObject({
      sourceText: 'The cache is local.',
      translatedText: '缓存位于本地。',
      status: 'revised',
      revisionCount: 1
    });
    expect(state.corrections).toEqual([
      {
        segmentId: 'seg-1',
        beforeSourceText: 'The cash is local.',
        afterSourceText: 'The cache is local.',
        beforeTranslatedText: '现金是本地的。',
        afterTranslatedText: '缓存位于本地。',
        reason: '术语修正：cash -> cache',
        revisedAtMs: 1400
      }
    ]);
  });

  it('resets all session state', () => {
    const active = interpretationReducer(emptyState, {
      type: 'partial',
      segmentId: 'seg-1',
      sourceText: 'A live sentence.',
      startedAtMs: 0
    });

    expect(interpretationReducer(active, { type: 'reset' })).toEqual(emptyState);
  });
});

describe('deriveInterpretationMetrics', () => {
  it('counts translated and revised segments', () => {
    const state = {
      status: 'running' as const,
      corrections: [{ segmentId: 'seg-1' }],
      segments: [
        { id: 'seg-1', status: 'revised' as const },
        { id: 'seg-2', status: 'translated' as const },
        { id: 'seg-3', status: 'recognizing' as const }
      ]
    } as InterpretationState;

    expect(deriveInterpretationMetrics(state)).toEqual({
      totalSegments: 3,
      translatedSegments: 2,
      correctionCount: 1,
      activeSegmentId: 'seg-3'
    });
  });
});

export type SessionStatus = 'idle' | 'running' | 'paused' | 'complete' | 'error';

export type SegmentStatus = 'recognizing' | 'translated' | 'revised';

export type InterpretationSegment = {
  id: string;
  sourceText: string;
  translatedText: string;
  startedAtMs: number;
  completedAtMs?: number;
  status: SegmentStatus;
  revisionCount: number;
};

export type CorrectionRecord = {
  segmentId: string;
  beforeSourceText: string;
  afterSourceText: string;
  beforeTranslatedText: string;
  afterTranslatedText: string;
  reason: string;
  revisedAtMs: number;
};

export type InterpretationState = {
  segments: InterpretationSegment[];
  corrections: Partial<CorrectionRecord>[];
  status: SessionStatus;
  errorMessage?: string;
};

export type InterpretationEvent =
  | {
      type: 'partial';
      segmentId: string;
      sourceText: string;
      startedAtMs: number;
    }
  | {
      type: 'translation';
      segmentId: string;
      translatedText: string;
      completedAtMs: number;
    }
  | {
      type: 'revision';
      segmentId: string;
      correctedSourceText: string;
      correctedTranslatedText: string;
      reason: string;
      revisedAtMs: number;
    }
  | {
      type: 'status';
      status: SessionStatus;
      errorMessage?: string;
    }
  | {
      type: 'reset';
    };

export type InterpretationMetrics = {
  totalSegments: number;
  translatedSegments: number;
  correctionCount: number;
  activeSegmentId?: string;
};

export const initialInterpretationState: InterpretationState = {
  segments: [],
  corrections: [],
  status: 'idle'
};

export function interpretationReducer(
  state: InterpretationState,
  event: InterpretationEvent
): InterpretationState {
  switch (event.type) {
    case 'partial':
      return upsertSegment(state, {
        id: event.segmentId,
        sourceText: event.sourceText,
        translatedText: '',
        startedAtMs: event.startedAtMs,
        status: 'recognizing',
        revisionCount: 0
      });
    case 'translation':
      return updateSegment(state, event.segmentId, (segment) => ({
        ...segment,
        translatedText: event.translatedText,
        completedAtMs: event.completedAtMs,
        status: 'translated'
      }));
    case 'revision':
      return reviseSegment(state, event);
    case 'status':
      return {
        ...state,
        status: event.status,
        errorMessage: event.errorMessage
      };
    case 'reset':
      return initialInterpretationState;
    default:
      return state;
  }
}

export function deriveInterpretationMetrics(
  state: InterpretationState
): InterpretationMetrics {
  const activeSegment = [...state.segments]
    .reverse()
    .find((segment) => segment.status === 'recognizing');

  return {
    totalSegments: state.segments.length,
    translatedSegments: state.segments.filter((segment) =>
      ['translated', 'revised'].includes(segment.status)
    ).length,
    correctionCount: state.corrections.length,
    activeSegmentId: activeSegment?.id
  };
}

function upsertSegment(
  state: InterpretationState,
  nextSegment: InterpretationSegment
): InterpretationState {
  const existingIndex = state.segments.findIndex((segment) => segment.id === nextSegment.id);

  if (existingIndex === -1) {
    return {
      ...state,
      segments: [...state.segments, nextSegment]
    };
  }

  return updateSegment(state, nextSegment.id, (segment) => ({
    ...segment,
    sourceText: nextSegment.sourceText,
    startedAtMs: nextSegment.startedAtMs
  }));
}

function updateSegment(
  state: InterpretationState,
  segmentId: string,
  update: (segment: InterpretationSegment) => InterpretationSegment
): InterpretationState {
  return {
    ...state,
    segments: state.segments.map((segment) =>
      segment.id === segmentId ? update(segment) : segment
    )
  };
}

function reviseSegment(
  state: InterpretationState,
  event: Extract<InterpretationEvent, { type: 'revision' }>
): InterpretationState {
  const target = state.segments.find((segment) => segment.id === event.segmentId);

  if (!target) {
    return state;
  }

  const correction: CorrectionRecord = {
    segmentId: event.segmentId,
    beforeSourceText: target.sourceText,
    afterSourceText: event.correctedSourceText,
    beforeTranslatedText: target.translatedText,
    afterTranslatedText: event.correctedTranslatedText,
    reason: event.reason,
    revisedAtMs: event.revisedAtMs
  };

  return {
    ...updateSegment(state, event.segmentId, (segment) => ({
      ...segment,
      sourceText: event.correctedSourceText,
      translatedText: event.correctedTranslatedText,
      status: 'revised',
      revisionCount: segment.revisionCount + 1
    })),
    corrections: [...state.corrections, correction]
  };
}

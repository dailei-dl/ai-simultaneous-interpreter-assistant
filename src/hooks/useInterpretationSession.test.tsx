// @vitest-environment jsdom

import { act, renderHook } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import type { InterpretationEvent } from '../domain/interpretation';
import type { InterpretationProvider, InterpretationStreamHandlers } from '../providers/InterpretationProvider';
import { useInterpretationSession } from './useInterpretationSession';

class ManualProvider implements InterpretationProvider {
  handlers?: InterpretationStreamHandlers;
  cancel = vi.fn();

  start(handlers: InterpretationStreamHandlers) {
    this.handlers = handlers;
  }

  emit(event: InterpretationEvent) {
    this.handlers?.onEvent(event);
  }

  complete() {
    this.handlers?.onComplete();
  }
}

describe('useInterpretationSession', () => {
  it('starts a provider and records incoming interpretation events', () => {
    const provider = new ManualProvider();
    const { result } = renderHook(() => useInterpretationSession(() => provider));

    act(() => result.current.start());
    act(() =>
      provider.emit({
        type: 'partial',
        segmentId: 'seg-1',
        sourceText: 'Welcome to the workshop.',
        startedAtMs: 0
      })
    );

    expect(result.current.state.status).toBe('running');
    expect(result.current.state.segments[0].sourceText).toBe('Welcome to the workshop.');
  });

  it('pauses and resumes without clearing existing subtitles', () => {
    const provider = new ManualProvider();
    const { result } = renderHook(() => useInterpretationSession(() => provider));

    act(() => result.current.start());
    act(() =>
      provider.emit({
        type: 'partial',
        segmentId: 'seg-1',
        sourceText: 'The cache is local.',
        startedAtMs: 0
      })
    );
    act(() => result.current.pause());

    expect(provider.cancel).toHaveBeenCalledTimes(1);
    expect(result.current.state.status).toBe('paused');

    act(() => result.current.resume());

    expect(result.current.state.status).toBe('running');
    expect(result.current.state.segments).toHaveLength(1);
  });

  it('resets state and cancels the provider', () => {
    const provider = new ManualProvider();
    const { result } = renderHook(() => useInterpretationSession(() => provider));

    act(() => result.current.start());
    act(() =>
      provider.emit({
        type: 'partial',
        segmentId: 'seg-1',
        sourceText: 'This is live.',
        startedAtMs: 0
      })
    );
    act(() => result.current.reset());

    expect(provider.cancel).toHaveBeenCalled();
    expect(result.current.state.status).toBe('idle');
    expect(result.current.state.segments).toEqual([]);
  });
});

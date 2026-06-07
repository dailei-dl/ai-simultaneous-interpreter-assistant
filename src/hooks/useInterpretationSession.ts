import { useCallback, useMemo, useReducer, useRef } from 'react';
import {
  deriveInterpretationMetrics,
  initialInterpretationState,
  interpretationReducer,
  type InterpretationState
} from '../domain/interpretation';
import { ScriptedInterpretationProvider } from '../providers/ScriptedInterpretationProvider';
import type { InterpretationProvider } from '../providers/InterpretationProvider';

export type InterpretationSession = {
  state: InterpretationState;
  metrics: ReturnType<typeof deriveInterpretationMetrics>;
  start: () => void;
  pause: () => void;
  resume: () => void;
  reset: () => void;
};

export function useInterpretationSession(
  createProvider: () => InterpretationProvider = () => new ScriptedInterpretationProvider()
): InterpretationSession {
  const [state, dispatch] = useReducer(interpretationReducer, initialInterpretationState);
  const providerRef = useRef<InterpretationProvider | null>(null);

  const beginProvider = useCallback(() => {
    const provider = createProvider();
    providerRef.current = provider;
    dispatch({ type: 'status', status: 'running' });

    provider.start({
      onEvent: dispatch,
      onComplete: () => dispatch({ type: 'status', status: 'complete' }),
      onError: (error) =>
        dispatch({ type: 'status', status: 'error', errorMessage: error.message })
    });
  }, [createProvider]);

  const start = useCallback(() => {
    providerRef.current?.cancel();
    dispatch({ type: 'status', status: 'idle' });
    beginProvider();
  }, [beginProvider]);

  const pause = useCallback(() => {
    providerRef.current?.cancel();
    dispatch({ type: 'status', status: 'paused' });
  }, []);

  const resume = useCallback(() => {
    beginProvider();
  }, [beginProvider]);

  const reset = useCallback(() => {
    providerRef.current?.cancel();
    providerRef.current = null;
    dispatch({ type: 'status', status: 'idle' });
    dispatch({ type: 'reset' });
  }, []);

  const metrics = useMemo(() => deriveInterpretationMetrics(state), [state]);

  return {
    state,
    metrics,
    start,
    pause,
    resume,
    reset
  };
}

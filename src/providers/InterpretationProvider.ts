import type { InterpretationEvent } from '../domain/interpretation';

export type InterpretationStreamHandlers = {
  onEvent: (event: InterpretationEvent) => void;
  onComplete: () => void;
  onError: (error: Error) => void;
};

export type InterpretationProvider = {
  start: (handlers: InterpretationStreamHandlers) => void;
  cancel: () => void;
};

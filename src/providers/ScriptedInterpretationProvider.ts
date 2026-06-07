import type { ScriptedInterpretationStep } from '../domain/demoScript';
import { demoScript } from '../domain/demoScript';
import type { InterpretationProvider, InterpretationStreamHandlers } from './InterpretationProvider';

export class ScriptedInterpretationProvider implements InterpretationProvider {
  private timers: ReturnType<typeof setTimeout>[] = [];
  private cancelled = false;

  constructor(private readonly script: ScriptedInterpretationStep[] = demoScript) {}

  start(handlers: InterpretationStreamHandlers) {
    this.cancel();
    this.cancelled = false;

    if (this.script.length === 0) {
      handlers.onComplete();
      return;
    }

    this.script.forEach((step, index) => {
      const timer = globalThis.setTimeout(() => {
        if (this.cancelled) {
          return;
        }

        try {
          handlers.onEvent(step.event);

          if (index === this.script.length - 1) {
            handlers.onComplete();
          }
        } catch (error) {
          handlers.onError(error instanceof Error ? error : new Error(String(error)));
        }
      }, step.delayMs);

      this.timers.push(timer);
    });
  }

  cancel() {
    this.cancelled = true;
    this.timers.forEach((timer) => globalThis.clearTimeout(timer));
    this.timers = [];
  }
}

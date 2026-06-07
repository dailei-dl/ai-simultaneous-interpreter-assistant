import { afterEach, describe, expect, it, vi } from 'vitest';
import { demoScript } from '../domain/demoScript';
import { ScriptedInterpretationProvider } from './ScriptedInterpretationProvider';

describe('ScriptedInterpretationProvider', () => {
  afterEach(() => {
    vi.useRealTimers();
  });

  it('emits scripted events in delay order and completes', async () => {
    vi.useFakeTimers();
    const provider = new ScriptedInterpretationProvider([
      {
        delayMs: 100,
        event: {
          type: 'partial',
          segmentId: 'seg-a',
          sourceText: 'Hello from the keynote.',
          startedAtMs: 0
        }
      },
      {
        delayMs: 250,
        event: {
          type: 'translation',
          segmentId: 'seg-a',
          translatedText: '主题演讲向大家问好。',
          completedAtMs: 250
        }
      }
    ]);
    const events: string[] = [];

    provider.start({
      onEvent: (event) => events.push(event.type),
      onComplete: () => events.push('complete'),
      onError: (error) => events.push(error.message)
    });

    await vi.advanceTimersByTimeAsync(99);
    expect(events).toEqual([]);

    await vi.advanceTimersByTimeAsync(1);
    expect(events).toEqual(['partial']);

    await vi.advanceTimersByTimeAsync(150);
    expect(events).toEqual(['partial', 'translation', 'complete']);
  });

  it('cancels pending events', async () => {
    vi.useFakeTimers();
    const provider = new ScriptedInterpretationProvider(demoScript);
    const events: string[] = [];

    provider.start({
      onEvent: (event) => events.push(event.type),
      onComplete: () => events.push('complete'),
      onError: (error) => events.push(error.message)
    });

    await vi.advanceTimersByTimeAsync(500);
    provider.cancel();
    const eventCountAtCancel = events.length;

    await vi.advanceTimersByTimeAsync(10_000);

    expect(events.length).toBe(eventCountAtCancel);
    expect(events).not.toContain('complete');
  });
});

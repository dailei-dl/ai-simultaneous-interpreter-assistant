import type { InterpretationEvent } from './interpretation';

export type ScriptedInterpretationStep = {
  delayMs: number;
  event: InterpretationEvent;
};

export const demoScript: ScriptedInterpretationStep[] = [
  {
    delayMs: 350,
    event: {
      type: 'partial',
      segmentId: 'seg-1',
      sourceText: 'Good morning everyone, today we are talking about real time AI systems.',
      startedAtMs: 0
    }
  },
  {
    delayMs: 950,
    event: {
      type: 'translation',
      segmentId: 'seg-1',
      translatedText: '大家早上好，今天我们讨论实时 AI 系统。',
      completedAtMs: 950
    }
  },
  {
    delayMs: 1450,
    event: {
      type: 'partial',
      segmentId: 'seg-2',
      sourceText: 'The most important challenge is keeping the cash local.',
      startedAtMs: 1450
    }
  },
  {
    delayMs: 2150,
    event: {
      type: 'translation',
      segmentId: 'seg-2',
      translatedText: '最重要的挑战是让现金保持在本地。',
      completedAtMs: 2150
    }
  },
  {
    delayMs: 3000,
    event: {
      type: 'revision',
      segmentId: 'seg-2',
      correctedSourceText: 'The most important challenge is keeping the cache local.',
      correctedTranslatedText: '最重要的挑战是让缓存保持在本地。',
      reason: '术语修正：cash 被上下文纠正为 cache',
      revisedAtMs: 3000
    }
  },
  {
    delayMs: 3650,
    event: {
      type: 'partial',
      segmentId: 'seg-3',
      sourceText: 'When the speaker changes direction, the translation must catch up quickly.',
      startedAtMs: 3650
    }
  },
  {
    delayMs: 4550,
    event: {
      type: 'translation',
      segmentId: 'seg-3',
      translatedText: '当演讲者改变表达方向时，翻译必须快速跟上。',
      completedAtMs: 4550
    }
  },
  {
    delayMs: 5200,
    event: {
      type: 'partial',
      segmentId: 'seg-4',
      sourceText: 'This is why we combine streaming recognition with a revision channel.',
      startedAtMs: 5200
    }
  },
  {
    delayMs: 6100,
    event: {
      type: 'translation',
      segmentId: 'seg-4',
      translatedText: '这就是为什么我们把流式识别和修正通道结合起来。',
      completedAtMs: 6100
    }
  }
];

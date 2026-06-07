import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { InterpretationSegment } from '../domain/interpretation';

export type SpeechOutputState = {
  enabled: boolean;
  supported: boolean;
  toggle: () => void;
  stop: () => void;
};

export function useSpeechOutput(segments: InterpretationSegment[]): SpeechOutputState {
  const [enabled, setEnabled] = useState(false);
  const spokenSegmentIds = useRef(new Set<string>());
  const supported = useMemo(
    () => typeof window !== 'undefined' && 'speechSynthesis' in window,
    []
  );

  const stop = useCallback(() => {
    if (supported) {
      window.speechSynthesis.cancel();
    }
  }, [supported]);

  useEffect(() => {
    if (!enabled || !supported) {
      return;
    }

    const nextSegment = segments.find(
      (segment) =>
        segment.translatedText &&
        ['translated', 'revised'].includes(segment.status) &&
        !spokenSegmentIds.current.has(`${segment.id}:${segment.revisionCount}`)
    );

    if (!nextSegment) {
      return;
    }

    spokenSegmentIds.current.add(`${nextSegment.id}:${nextSegment.revisionCount}`);
    const utterance = new SpeechSynthesisUtterance(nextSegment.translatedText);
    utterance.lang = 'zh-CN';
    utterance.rate = 1;
    window.speechSynthesis.speak(utterance);
  }, [enabled, segments, supported]);

  return {
    enabled,
    supported,
    toggle: () => setEnabled((current) => !current),
    stop
  };
}

import { useEffect, useRef } from 'react';
import './styles.css';
import { ControlBar } from './components/ControlBar';
import { CorrectionTimeline } from './components/CorrectionTimeline';
import { MetricsStrip } from './components/MetricsStrip';
import { ProviderPanel } from './components/ProviderPanel';
import { SubtitleBoard } from './components/SubtitleBoard';
import { useInterpretationSession } from './hooks/useInterpretationSession';
import { useSpeechOutput } from './hooks/useSpeechOutput';

export default function App() {
  const session = useInterpretationSession();
  const speech = useSpeechOutput(session.state.segments);
  const didAutoplay = useRef(false);

  useEffect(() => {
    if (didAutoplay.current) {
      return;
    }

    didAutoplay.current = true;
    const shouldAutoplay = new URLSearchParams(window.location.search).get('autoplay') === '1';

    if (shouldAutoplay) {
      session.start();
    }
  }, [session]);

  return (
    <main className="app-shell">
      <header className="workspace-header">
        <div>
          <p className="eyebrow">Realtime interpretation workspace</p>
          <h1>AI 同声传译助手</h1>
          <p>将单向外语音频流实时转换为中文字幕，并展示自动修正后的上下文。</p>
        </div>
      </header>

      <ControlBar
        status={session.state.status}
        speechEnabled={speech.enabled}
        speechSupported={speech.supported}
        onStart={session.start}
        onPause={session.pause}
        onResume={session.resume}
        onReset={() => {
          speech.stop();
          session.reset();
        }}
        onToggleSpeech={speech.toggle}
      />

      <MetricsStrip metrics={session.metrics} speechSupported={speech.supported} />

      <div className="workspace-grid">
        <SubtitleBoard segments={session.state.segments} />
        <aside className="right-rail">
          <CorrectionTimeline corrections={session.state.corrections} />
          <ProviderPanel />
        </aside>
      </div>
    </main>
  );
}

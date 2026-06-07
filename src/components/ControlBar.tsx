import { Mic2, Pause, Play, RotateCcw, Volume2, VolumeX } from 'lucide-react';
import type { SessionStatus } from '../domain/interpretation';

type ControlBarProps = {
  status: SessionStatus;
  speechEnabled: boolean;
  speechSupported: boolean;
  onStart: () => void;
  onPause: () => void;
  onResume: () => void;
  onReset: () => void;
  onToggleSpeech: () => void;
};

const statusLabel: Record<SessionStatus, string> = {
  idle: '等待开始',
  running: '传译中',
  paused: '已暂停',
  complete: '已完成',
  error: '发生错误'
};

export function ControlBar({
  status,
  speechEnabled,
  speechSupported,
  onStart,
  onPause,
  onResume,
  onReset,
  onToggleSpeech
}: ControlBarProps) {
  const primaryLabel =
    status === 'running' ? '暂停' : status === 'paused' ? '继续' : '开始传译';
  const primaryAction = status === 'running' ? onPause : status === 'paused' ? onResume : onStart;
  const PrimaryIcon = status === 'running' ? Pause : Play;
  const SpeechIcon = speechEnabled ? Volume2 : VolumeX;

  return (
    <section className="control-bar" aria-label="传译控制">
      <div className="status-pill">
        <Mic2 size={18} aria-hidden="true" />
        <span>{statusLabel[status]}</span>
      </div>
      <div className="control-actions">
        <button className="primary-button" type="button" onClick={primaryAction}>
          <PrimaryIcon size={18} aria-hidden="true" />
          {primaryLabel}
        </button>
        <button className="ghost-button" type="button" onClick={onReset}>
          <RotateCcw size={18} aria-hidden="true" />
          重置
        </button>
        <button
          className="ghost-button"
          type="button"
          disabled={!speechSupported}
          onClick={onToggleSpeech}
          title={speechSupported ? '切换中文语音输出' : '当前浏览器不支持语音合成'}
        >
          <SpeechIcon size={18} aria-hidden="true" />
          {speechEnabled ? '关闭语音' : '语音字幕'}
        </button>
      </div>
    </section>
  );
}

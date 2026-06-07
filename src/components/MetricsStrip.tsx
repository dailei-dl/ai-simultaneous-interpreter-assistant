import { Activity, Captions, RefreshCw } from 'lucide-react';
import type { InterpretationMetrics } from '../domain/interpretation';

type MetricsStripProps = {
  metrics: InterpretationMetrics;
  speechSupported: boolean;
};

export function MetricsStrip({ metrics, speechSupported }: MetricsStripProps) {
  return (
    <section className="metrics-strip" aria-label="传译指标">
      <Metric icon={<Captions size={18} />} label="片段" value={String(metrics.totalSegments)} />
      <Metric icon={<Activity size={18} />} label="已输出" value={String(metrics.translatedSegments)} />
      <Metric icon={<RefreshCw size={18} />} label="修正" value={String(metrics.correctionCount)} />
      <Metric label="语音" value={speechSupported ? '可用' : '字幕模式'} />
    </section>
  );
}

function Metric({
  icon,
  label,
  value
}: {
  icon?: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="metric-item">
      {icon}
      <span>{label}</span>
      <strong>{value}</strong>
    </div>
  );
}

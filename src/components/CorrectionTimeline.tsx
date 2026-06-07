import type { CorrectionRecord } from '../domain/interpretation';

type CorrectionTimelineProps = {
  corrections: Partial<CorrectionRecord>[];
};

export function CorrectionTimeline({ corrections }: CorrectionTimelineProps) {
  return (
    <section className="side-panel" aria-label="自动修正记录">
      <div className="panel-heading">
        <span className="column-label">Revision channel</span>
        <h2>自动修正</h2>
      </div>
      {corrections.length === 0 ? (
        <p className="panel-muted">等待上下文触发术语、数字或专有名词修正。</p>
      ) : (
        <ol className="correction-list">
          {corrections.map((correction, index) => (
            <li key={`${correction.segmentId}-${index}`}>
              <strong>{correction.reason}</strong>
              <span>{correction.beforeTranslatedText}</span>
              <span>{correction.afterTranslatedText}</span>
            </li>
          ))}
        </ol>
      )}
    </section>
  );
}

import type { InterpretationSegment } from '../domain/interpretation';

type SubtitleBoardProps = {
  segments: InterpretationSegment[];
};

export function SubtitleBoard({ segments }: SubtitleBoardProps) {
  return (
    <section className="subtitle-board" aria-label="实时字幕">
      <div className="board-header">
        <div>
          <span className="column-label">Source</span>
          <h2>外语音频识别</h2>
        </div>
        <div>
          <span className="column-label">Chinese</span>
          <h2>中文字幕</h2>
        </div>
      </div>

      <div className="subtitle-list">
        {segments.length === 0 ? (
          <div className="empty-state">点击开始传译，系统会按实时节奏输出字幕。</div>
        ) : (
          segments.map((segment) => (
            <article className={`subtitle-row ${segment.status}`} key={segment.id}>
              <p className="source-text">{segment.sourceText}</p>
              <div className="translation-cell">
                <p>{segment.translatedText || '正在等待上下文...'}</p>
                <span className="segment-status">
                  {segment.status === 'recognizing'
                    ? '识别中'
                    : segment.status === 'translated'
                      ? '已翻译'
                      : `修正 ${segment.revisionCount}`}
                </span>
              </div>
            </article>
          ))
        )}
      </div>
    </section>
  );
}

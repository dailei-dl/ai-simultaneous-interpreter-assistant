export function ProviderPanel() {
  return (
    <section className="side-panel provider-panel" aria-label="AI Provider 状态">
      <div className="panel-heading">
        <span className="column-label">Provider</span>
        <h2>脚本流演示</h2>
      </div>
      <p>
        默认使用可复现的 scripted provider，按时间片输出识别、翻译与修正事件。
        真实 ASR、翻译、TTS 服务可按同一接口替换。
      </p>
      <div className="provider-steps">
        <span>ASR stream</span>
        <span>Translation</span>
        <span>Revision</span>
        <span>Subtitle / Voice</span>
      </div>
    </section>
  );
}

# AI 同声传译助手

面向观看英语演讲、技术分享、国际会议和网课的用户，本项目提供一个可复现的 AI 同声传译助手演示版。它将单向外语音频流抽象为实时事件流，并以中文字幕和可选语音输出呈现，同时展示系统如何根据后续上下文自动修正之前的识别或翻译错误。

## Demo 视频

视频链接：[AI 同声传译助手 demo 视频](https://github.com/dailei-dl/ai-simultaneous-interpreter-assistant/releases/download/demo-video-v1/ai-interpreter-demo.mp4)

建议录制内容见 [docs/demo-script.md](docs/demo-script.md)。

## 已实现功能

- 实时传译工作台：开始、暂停、继续、重置。
- 流式字幕：外语识别文本和中文字幕双栏展示。
- 自动修正：演示 `cash -> cache` 这类上下文术语修正，并回写旧字幕。
- 指标监控：片段数、已输出数、修正数、语音支持状态。
- 语音输出：浏览器支持 `SpeechSynthesis` 时可朗读中文译文；不支持时自动保留字幕模式。
- 可替换 AI Provider：默认使用 scripted provider 便于评审复现，真实 ASR、翻译、TTS 可按接口接入。

## 技术栈与依赖

运行环境：

- Node.js 20+ 推荐
- npm

主要依赖：

- React：前端 UI。
- Vite：开发服务器与构建。
- TypeScript：类型约束。
- Vitest：单元测试。
- Testing Library：组件与 hook 测试。
- lucide-react：按钮与状态图标。

原创功能部分：

- 解释事件模型与 reducer：`src/domain/interpretation.ts`
- 脚本流 provider：`src/providers/ScriptedInterpretationProvider.ts`
- 会话编排 hook：`src/hooks/useInterpretationSession.ts`
- 中文语音输出 hook：`src/hooks/useSpeechOutput.ts`
- 同传工作台 UI：`src/App.tsx` 与 `src/components/*`

第三方库仅用于框架、构建、测试和图标，不包含核心同传业务逻辑。

## 本地运行

```bash
npm install
npm run dev
```

默认开发地址通常为：

```text
http://127.0.0.1:5173/
```

## 测试与构建

```bash
npm run test
npm run build
```

当前验证覆盖：

- 解释状态 reducer 的识别、翻译、修正、重置。
- scripted provider 的事件顺序与取消。
- 会话 hook 的开始、暂停、继续、重置。
- App 的字幕流、修正展示和控制按钮。

## 架构说明

```text
Scripted Provider
  -> InterpretationEvent(partial / translation / revision)
  -> interpretationReducer
  -> React Workspace
  -> Subtitles / Correction Timeline / SpeechSynthesis
```

真实 AI 服务接入建议：

1. 在 `src/providers/InterpretationProvider.ts` 中复用 `InterpretationProvider` 接口。
2. 新增真实 provider，例如 `RealtimeAiInterpretationProvider`。
3. 将 ASR partial、翻译完成、修正结果分别映射成 `partial`、`translation`、`revision` 事件。
4. 保持 UI 和 reducer 不变，只替换 provider 创建函数。

## PR 与持续交付说明

本仓库按小粒度 commit 组织，建议后续每个功能以独立 PR 合并。PR 描述请使用 [.github/pull_request_template.md](.github/pull_request_template.md)，确保包含：

- 功能描述
- 实现思路
- 测试方式
- 第三方依赖说明
- 复用代码来源说明

## 已知限制

- 默认版本不捕获系统音频，使用可复现的 scripted stream 进行 demo。
- 暂停后继续会重新触发 provider，适合作为 MVP 演示；真实音频 offset 续播可在真实 provider 中扩展。
- 浏览器语音输出依赖本机浏览器能力，评审复现时字幕模式始终可用。

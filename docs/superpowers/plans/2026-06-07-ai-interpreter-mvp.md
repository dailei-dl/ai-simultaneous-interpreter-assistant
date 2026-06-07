# AI Interpreter MVP Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a reproducible browser demo for an AI simultaneous interpretation assistant with live subtitles, correction events, speech output, README, and PR documentation.

**Architecture:** Use Vite + React + TypeScript for a single-page workspace. Keep the AI behavior behind a provider interface, with a deterministic scripted provider for the MVP and clear seams for real ASR, translation, and TTS providers later.

**Tech Stack:** Node.js, npm, Vite, React, TypeScript, Vitest, Testing Library, browser SpeechSynthesis.

---

## File Structure

- Create `package.json`: scripts and dependencies.
- Create `index.html`, `src/main.tsx`, `src/App.tsx`, `src/styles.css`: app entry and workspace UI.
- Create `src/domain/interpretation.ts`: event, segment, reducer, and metrics types.
- Create `src/domain/demoScript.ts`: scripted interpretation timeline.
- Create `src/providers/InterpretationProvider.ts`: provider interface.
- Create `src/providers/ScriptedInterpretationProvider.ts`: timer-driven demo provider.
- Create `src/hooks/useInterpretationSession.ts`: session state and controls.
- Create `src/hooks/useSpeechOutput.ts`: optional Chinese speech output.
- Create `src/components/*.tsx`: focused UI sections.
- Create `src/**/*.test.ts(x)`: reducer, provider, hook, and component tests.
- Create `README.md`: project description, dependency list, run commands, demo video placeholder, original contribution statement.
- Create `.github/pull_request_template.md`: required PR title and description structure.

## Tasks

### Task 1: Scaffold React TypeScript App

**Files:**
- Create: `package.json`
- Create: `index.html`
- Create: `src/main.tsx`
- Create: `src/App.tsx`
- Create: `src/styles.css`
- Create: `tsconfig.json`
- Create: `vite.config.ts`
- Create: `vitest.setup.ts`

- [ ] Create the Vite/React/TypeScript skeleton with test scripts.
- [ ] Add a first smoke test that verifies the app title renders.
- [ ] Run `npm install`, `npm run test`, and `npm run build`.
- [ ] Commit with `chore: scaffold interpreter workspace`.

### Task 2: Add Domain Model and Reducer

**Files:**
- Create: `src/domain/interpretation.ts`
- Create: `src/domain/interpretation.test.ts`

- [ ] Write reducer tests for partial recognition, translation completion, and revision updates.
- [ ] Implement `interpretationReducer` and derived metrics.
- [ ] Run `npm run test -- src/domain/interpretation.test.ts`.
- [ ] Commit with `feat: add interpretation state model`.

### Task 3: Add Scripted Provider

**Files:**
- Create: `src/domain/demoScript.ts`
- Create: `src/providers/InterpretationProvider.ts`
- Create: `src/providers/ScriptedInterpretationProvider.ts`
- Create: `src/providers/ScriptedInterpretationProvider.test.ts`

- [ ] Write provider tests for event order and cancellation.
- [ ] Implement the provider with deterministic delays and cleanup.
- [ ] Run provider tests.
- [ ] Commit with `feat: add scripted interpretation provider`.

### Task 4: Add Session and Speech Hooks

**Files:**
- Create: `src/hooks/useInterpretationSession.ts`
- Create: `src/hooks/useInterpretationSession.test.tsx`
- Create: `src/hooks/useSpeechOutput.ts`

- [ ] Write hook tests for start, pause, resume, reset, and completion.
- [ ] Implement session orchestration and speech output fallback detection.
- [ ] Run hook tests.
- [ ] Commit with `feat: orchestrate interpretation sessions`.

### Task 5: Build Workspace UI

**Files:**
- Modify: `src/App.tsx`
- Modify: `src/styles.css`
- Create: `src/components/ControlBar.tsx`
- Create: `src/components/SubtitleBoard.tsx`
- Create: `src/components/CorrectionTimeline.tsx`
- Create: `src/components/MetricsStrip.tsx`
- Create: `src/components/ProviderPanel.tsx`
- Create: `src/App.test.tsx`

- [ ] Write component tests for controls, subtitles, corrections, and metrics.
- [ ] Implement the production UI with responsive layout and accessible controls.
- [ ] Run `npm run test` and `npm run build`.
- [ ] Commit with `feat: build live interpreter workspace`.

### Task 6: Add README and PR Documentation

**Files:**
- Create: `README.md`
- Create: `.github/pull_request_template.md`
- Create: `docs/demo-script.md`

- [ ] Document dependencies, setup, run commands, architecture, original work, and real AI provider extension points.
- [ ] Add a demo video script and placeholder link section.
- [ ] Add the PR template required by the competition brief.
- [ ] Commit with `docs: add delivery and PR documentation`.

### Task 7: Verify End-to-End

**Files:**
- Modify only if verification finds issues.

- [ ] Run `npm run test`.
- [ ] Run `npm run build`.
- [ ] Start the dev server.
- [ ] Open the app in Chrome and verify start, pause, reset, correction display, and speech toggle.
- [ ] Fix any issues found and commit focused fixes.

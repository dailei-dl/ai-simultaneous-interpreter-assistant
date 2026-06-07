# AI Interpreter Assistant Design

## Goal

Build a browser-based AI simultaneous interpretation assistant that can demonstrate a one-way foreign-language audio stream being converted into Chinese subtitles and optional spoken Chinese output. The first version must be stable enough for a demo video and README-based reproduction, while leaving clean provider boundaries for real ASR, translation, and TTS services.

## Scope

The MVP uses a scripted demo stream instead of requiring live audio capture or paid API keys. The stream emits partial recognition, translated subtitle, and revision events to prove the core product behavior:

- users can start, pause, resume, and reset an interpretation session;
- English source segments appear in order as if recognized from live audio;
- Chinese translations appear with low-latency status changes;
- earlier subtitles can be corrected by later revision events;
- corrected terms are visibly marked so reviewers can see the system's repair ability;
- Chinese translation can be spoken through the browser when speech synthesis is available;
- all external dependencies and the original demo engine are documented in README.

Out of scope for the first version:

- system audio loopback capture;
- production-grade microphone noise reduction;
- paid cloud ASR or TTS integration;
- multi-speaker diarization;
- persisted user accounts.

## Architecture

The app is a Vite + React + TypeScript single-page application. A local demo provider emits timed interpretation events that match the same interface a real AI provider would implement. UI state is managed in React with a reducer so correction events can update previously rendered subtitle segments without losing timeline order.

The main layers are:

- `src/domain`: event types, segment state, reducer, and demo script data.
- `src/providers`: stream provider interface plus the built-in scripted provider.
- `src/hooks`: session orchestration, timer control, and browser speech synthesis.
- `src/components`: controls, live subtitle board, correction timeline, metrics, and provider status.
- `src/test`: test helpers for deterministic provider and reducer checks.

## User Experience

The first screen is the usable interpretation workspace. It avoids a marketing landing page and focuses on repeated demo actions:

- top toolbar: session state, start/pause/reset controls, voice output toggle;
- main transcript area: source text on the left, Chinese subtitles on the right;
- correction timeline: shows which earlier segment was revised and why;
- metrics strip: latency mode, processed segments, corrections, and voice status;
- provider panel: current provider is "scripted demo", with notes that real AI providers can be plugged in.

The visual style should feel like a focused conference interpretation console: clear contrast, dense enough for live monitoring, but not overloaded. Corrections should be visible without disrupting reading flow.

## Data Flow

1. User starts a session.
2. `ScriptedInterpretationProvider` emits `partial`, `translation`, and `revision` events on a timer.
3. `useInterpretationSession` sends each event into the reducer.
4. The reducer creates or updates subtitle segments by stable segment id.
5. Components render source text, translation, statuses, corrections, and metrics.
6. When voice output is enabled, completed Chinese translations are sent to `SpeechSynthesisUtterance` if the browser supports it.

## Error Handling

The provider reports completion and failure through explicit stream callbacks. The UI handles unsupported speech synthesis by showing subtitles only. Reset cancels the active provider timer and clears spoken output so repeated demo runs behave consistently.

## Testing

Automated tests cover:

- provider event order and cancellation;
- reducer insertion, translation update, and revision behavior;
- session-level start, pause, resume, and reset state;
- UI rendering for corrections and status counters.

Manual verification covers:

- `npm run test`;
- `npm run build`;
- browser smoke test at the local dev URL;
- demo video script proving real-time subtitle flow and correction.

## Delivery Notes

The repository should include:

- `README.md` with dependencies, run commands, architecture, original work statement, and demo video placeholder;
- `.github/pull_request_template.md` matching the required PR description format;
- a small sample PR plan in documentation so future commits stay granular;
- no hidden API key requirement for the default demo.

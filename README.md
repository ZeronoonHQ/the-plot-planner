# The Plot

A tactical, terminal-styled planner for one big goal. You set a "Grand Scheme" (for example *$10K MRR*), break
it into "plots" (milestones) and steps, and talk it through with a Gemini-powered strategy assistant that
sees your whole plan, remembers the facts you give it and takes on the personality you configure.

Prototyped in Google AI Studio (working title "GrandMaster") and exported as a Vite + React app.

## What it does

**Planning**
- One primary objective at the top, plots underneath, and actionable steps inside each plot with
  `todo` / `in-progress` / `done` status.
- Quick entry bar to add a task to the active plot or start a new plot.
- Strategy overview: progress per plot, completed plots, and a feed of insights and recommended actions.
- Plot detail modal with a best / expected / worst-case projection chart (Recharts, sample data for now),
  tactical summary and risk assessment panels.

**AI strategist (Gemini)**
- A global "Neural Intelligence Core" chat and a per-plot chat hub. Every request includes the full plan as
  context, plus the active plot when there is one, so answers refer to your actual plots and steps.
- Editable personality (system prompt) and a memory list of facts that is injected into every conversation.
- Markdown rendering for responses.

**Privacy toggle**
- One click swaps the real plan for a harmless decoy plan (the "strict mode" view) for screen sharing or
  working in public; edits are disabled while the decoy is showing.

## How it works

```mermaid
flowchart LR
    UI[React app<br/>App.tsx state] -->|plan + chat history + personality + memory| G[geminiService.ts]
    G -->|generateContent| API[Gemini API]
    UI -.->|planned| DB[(Supabase schema<br/>supabase_migration.sql)]
```

- All state lives in React (`App.tsx`); the sign-in screen is a front-end placeholder that accepts any email
  and password, and nothing is persisted between reloads yet.
- `src/services/geminiService.ts` builds a system instruction from the personality, memory and the serialised
  plan, sends the chat history to `gemini-3-flash-preview` through `@google/genai`, and returns the text.
- `supabase_migration.sql` is the designed persistence layer and is not wired into the UI yet: tables for
  profiles, schemes, plots, steps, feedback, chat messages, system config and scheme memory, with row-level
  security scoped to the owning user and realtime enabled on the plan tables.

## Tech stack

React 19, TypeScript, Vite 6, Tailwind CSS 4, Motion, Recharts, react-markdown, lucide-react, Google Gen AI SDK
(Gemini), Supabase/PostgreSQL (schema).

## Project structure

```
src/
  App.tsx                    app state, views, privacy toggle
  constants.ts               types, sample plan and decoy plan
  services/geminiService.ts  Gemini chat with plan context
  components/
    GrandScheme.tsx, StrategyOverview.tsx, PlotDetails.tsx, PlotModal.tsx
    ChatView.tsx, PlotChatHub.tsx, QuickEntry.tsx, Sidebar.tsx, TopBar.tsx, AuthPage.tsx
supabase_migration.sql       planned database schema with RLS
metadata.json                Google AI Studio app metadata
```

## Setup

```bash
npm install
cp .env.example .env    # add your GEMINI_API_KEY
npm run dev             # http://localhost:3000
```

| Variable | Purpose |
|---|---|
| `GEMINI_API_KEY` | Gemini API key from Google AI Studio |
| `DISABLE_HMR` | optional, `true` disables hot reload (used inside AI Studio) |

**Local development only:** following the AI Studio template, `vite.config.ts` inlines `GEMINI_API_KEY` into
the client bundle, so anyone who can load the built app can read the key. Use your own key locally and move
the Gemini call behind a small server endpoint before deploying it anywhere public.

## Status

Built in 2026 as a working prototype. Published as a portfolio snapshot; persistence (Supabase) and real
authentication are the next steps.

## Credits

Built by Fort Michael / Zeronoon Limited. Licensed under the [MIT License](LICENSE).

# inSight: AI-Native Food Ingredient Understanding

A production-ready React web app that analyzes food ingredient lists and delivers calm, non-judgmental insights powered by AI.

## Product Philosophy

**inSight** is built on the principle that **AI is the interface, not a feature**. The app:

-  **Zero friction**: No signup, no navigation, no clutter
-  **Cognitive load optimized**: White space heavy, minimal UI
-  **Conversational, not prescriptive**: Never says "you should" or "bad"
-  **Insight-first**: Surfaces 2–3 prioritized insights only
-  **Explicit uncertainty**: Every claim includes confidence disclaimers
-  **Decision support**: Frames insights to preserve user agency

### Tone Guidelines

- **Probabilistic language**: "seems", "may", "often" (not absolutes)
- **No fear-based language**: No "dangerous", "bad", "avoid"
- **Contextualized claims**: "If consumed frequently vs. occasionally"
- **Uncertainty disclosure**: Every insight includes caveats

## Running Locally

'bash
npm install
npm run dev
'

Open http://localhost:5173

## Replacing Mock AI with Real LLM

Mock AI is in src/utils/aiReasoning.ts. To use OpenAI:

1. npm install openai
2. Create .env.local with REACT_APP_OPENAI_KEY=sk-...
3. Replace the function in aiReasoning.ts with your LLM call

## Tech Stack

- React 18 + TypeScript
- Vite
- Tailwind CSS
- Mock AI (ready to swap)

## Key Files

- src/App.tsx: Main orchestrator
- src/utils/aiReasoning.ts: MOCK AI (replace this)
- src/components/: UI components (InputScreen, InsightPanel, etc.)
- src/hooks/useIngredientAnalysis.ts: Workflow management

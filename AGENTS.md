# LangchainFramework

Small TypeScript playground for LangChain agents (ESM, run with `tsx`).

## Setup

- Install: `npm install`
- Environment variables live in `.env` (loaded via `dotenv/config`). Never commit it.
- The default model is `ollama:llama3.1`, so a local Ollama server with `llama3.1` pulled must be running.
- Other providers installed: `@langchain/anthropic`, `@langchain/openai` (need API keys in `.env`).

## Run

- `npx tsx agent1.ts`
- There is no `start` script in `package.json`, so `npm run agent1.ts` does not work.

## Structure

- `agent1.ts`: agent built with `createAgent` and a `get_weather` tool (zod schema); prints the last message content.

## Conventions

- `"type": "module"`: use ES imports and top-level `await`.
- Define tools with `tool()` from `langchain` and validate input with `zod`.
- Give each tool a clear `name` and `description` so the model can select it.
- Keep each agent in its own file (`agentN.ts`).

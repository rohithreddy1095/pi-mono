# @mariozechner/pi-strands

`pi-strands` is a Strands-oriented entrypoint for the pi harness.

Today it provides:

- A dedicated `pi-strands` CLI binary
- A separate default agent directory at `~/.pi-strands/agent`
- Runtime selection surface for `pi-ai` and future Strands adapters
- A `createPiStrandsSession()` SDK entrypoint that reuses the current pi harness stack

Current runtime status:

- `pi-ai`: implemented
- `strands`: configuration surface is wired, but the Strands-backed runtime agent is not implemented in this repo yet

## Installation

```bash
npm install -g @mariozechner/pi-strands
```

## Usage

```bash
pi-strands
pi-strands --runtime pi-ai
PI_STRANDS_RUNTIME=pi-ai pi-strands --print "Summarize this repository"
```

Runtime options:

- `--runtime <pi-ai|strands>`
- `--strands-backend <ts|python>`
- `PI_STRANDS_RUNTIME`
- `PI_STRANDS_BACKEND`

The wrapper defaults `PI_CODING_AGENT_DIR` to `~/.pi-strands/agent` unless you set it explicitly.

## SDK

```typescript
import { createPiStrandsSession } from "@mariozechner/pi-strands";

const { session, runtimeConfig } = await createPiStrandsSession({
	runtime: "pi-ai",
});
```

If you want to experiment with a custom Strands-backed agent before this package ships one, pass a custom `agentFactory` through `createPiStrandsSession()`.

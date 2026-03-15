import { homedir } from "node:os";
import { join } from "node:path";
import { Agent } from "@mariozechner/pi-agent-core";
import type { CreateAgentSessionAgentFactory } from "@mariozechner/pi-coding-agent";

export const PI_STRANDS_RUNTIME_ENV = "PI_STRANDS_RUNTIME";
export const PI_STRANDS_BACKEND_ENV = "PI_STRANDS_BACKEND";

export type PiStrandsRuntime = "pi-ai" | "strands";
export type StrandsBackend = "ts" | "python";

export interface PiStrandsRuntimeConfig {
	runtime: PiStrandsRuntime;
	strandsBackend: StrandsBackend;
}

export interface ResolvePiStrandsRuntimeConfigOptions {
	runtime?: PiStrandsRuntime;
	strandsBackend?: StrandsBackend;
	env?: NodeJS.ProcessEnv;
}

const VALID_RUNTIMES = new Set<PiStrandsRuntime>(["pi-ai", "strands"]);
const VALID_STRANDS_BACKENDS = new Set<StrandsBackend>(["ts", "python"]);

function normalizeRuntime(runtime: PiStrandsRuntime | undefined, env: NodeJS.ProcessEnv): PiStrandsRuntime {
	const value = runtime ?? env[PI_STRANDS_RUNTIME_ENV];
	if (!value) {
		return "pi-ai";
	}
	if (VALID_RUNTIMES.has(value as PiStrandsRuntime)) {
		return value as PiStrandsRuntime;
	}
	throw new Error(
		`Invalid ${PI_STRANDS_RUNTIME_ENV} value "${value}". Valid values: ${Array.from(VALID_RUNTIMES).join(", ")}.`,
	);
}

function normalizeStrandsBackend(backend: StrandsBackend | undefined, env: NodeJS.ProcessEnv): StrandsBackend {
	const value = backend ?? env[PI_STRANDS_BACKEND_ENV];
	if (!value) {
		return "ts";
	}
	if (VALID_STRANDS_BACKENDS.has(value as StrandsBackend)) {
		return value as StrandsBackend;
	}
	throw new Error(
		`Invalid ${PI_STRANDS_BACKEND_ENV} value "${value}". Valid values: ${Array.from(VALID_STRANDS_BACKENDS).join(", ")}.`,
	);
}

export function resolvePiStrandsRuntimeConfig(
	options: ResolvePiStrandsRuntimeConfigOptions = {},
): PiStrandsRuntimeConfig {
	const env = options.env ?? process.env;
	return {
		runtime: normalizeRuntime(options.runtime, env),
		strandsBackend: normalizeStrandsBackend(options.strandsBackend, env),
	};
}

export function getDefaultPiStrandsAgentDir(): string {
	return join(homedir(), ".pi-strands", "agent");
}

export function createPiAiAgentFactory(): CreateAgentSessionAgentFactory {
	return ({ agentOptions }) => new Agent(agentOptions);
}

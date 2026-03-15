import {
	type CreateAgentSessionOptions,
	type CreateAgentSessionResult,
	createAgentSession,
} from "@mariozechner/pi-coding-agent";
import {
	createPiAiAgentFactory,
	getDefaultPiStrandsAgentDir,
	type PiStrandsRuntimeConfig,
	type ResolvePiStrandsRuntimeConfigOptions,
	resolvePiStrandsRuntimeConfig,
} from "./runtime.js";

export interface CreatePiStrandsSessionOptions
	extends CreateAgentSessionOptions,
		ResolvePiStrandsRuntimeConfigOptions {}

export interface CreatePiStrandsSessionResult extends CreateAgentSessionResult {
	runtimeConfig: PiStrandsRuntimeConfig;
}

export async function createPiStrandsSession(
	options: CreatePiStrandsSessionOptions = {},
): Promise<CreatePiStrandsSessionResult> {
	const { runtime, strandsBackend, ...sessionOptions } = options;
	const runtimeConfig = resolvePiStrandsRuntimeConfig({ runtime, strandsBackend });
	const agentDir = sessionOptions.agentDir ?? getDefaultPiStrandsAgentDir();

	if (runtimeConfig.runtime === "strands" && !sessionOptions.agentFactory) {
		throw new Error(
			`The Strands runtime is selected (${runtimeConfig.strandsBackend}) but no Strands-backed agentFactory is configured yet.`,
		);
	}

	const result = await createAgentSession({
		...sessionOptions,
		agentDir,
		agentFactory: sessionOptions.agentFactory ?? createPiAiAgentFactory(),
	});

	return {
		...result,
		runtimeConfig,
	};
}

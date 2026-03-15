import { main as runCodingAgentMain } from "@mariozechner/pi-coding-agent";
import {
	getDefaultPiStrandsAgentDir,
	type PiStrandsRuntime,
	resolvePiStrandsRuntimeConfig,
	type StrandsBackend,
} from "./runtime.js";
import { createPiStrandsSession } from "./session.js";

interface ParsedPiStrandsArgs {
	runtime?: PiStrandsRuntime;
	strandsBackend?: StrandsBackend;
	remainingArgs: string[];
}

function getFlagValue(args: string[], index: number, flagName: string): string {
	if (index + 1 >= args.length) {
		throw new Error(`Missing value for ${flagName}`);
	}
	return args[index + 1];
}

function parsePiStrandsArgs(args: string[]): ParsedPiStrandsArgs {
	const remainingArgs: string[] = [];
	let runtime: PiStrandsRuntime | undefined;
	let strandsBackend: StrandsBackend | undefined;

	for (let i = 0; i < args.length; i++) {
		const arg = args[i];

		if (arg === "--runtime") {
			runtime = getFlagValue(args, i, "--runtime") as PiStrandsRuntime;
			i++;
			continue;
		}
		if (arg.startsWith("--runtime=")) {
			runtime = arg.slice("--runtime=".length) as PiStrandsRuntime;
			continue;
		}
		if (arg === "--strands-backend") {
			strandsBackend = getFlagValue(args, i, "--strands-backend") as StrandsBackend;
			i++;
			continue;
		}
		if (arg.startsWith("--strands-backend=")) {
			strandsBackend = arg.slice("--strands-backend=".length) as StrandsBackend;
			continue;
		}

		remainingArgs.push(arg);
	}

	return { runtime, strandsBackend, remainingArgs };
}

export async function main(args: string[]): Promise<void> {
	const parsed = parsePiStrandsArgs(args);
	const runtimeConfig = resolvePiStrandsRuntimeConfig({
		runtime: parsed.runtime,
		strandsBackend: parsed.strandsBackend,
	});

	if (!process.env.PI_CODING_AGENT_DIR) {
		process.env.PI_CODING_AGENT_DIR = getDefaultPiStrandsAgentDir();
	}

	await runCodingAgentMain(parsed.remainingArgs, {
		createAgentSession: (options) =>
			createPiStrandsSession({
				...options,
				runtime: runtimeConfig.runtime,
				strandsBackend: runtimeConfig.strandsBackend,
			}),
	});
}

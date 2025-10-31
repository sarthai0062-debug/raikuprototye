export type Priority = 'low' | 'normal' | 'high';

export interface ExecuteGuaranteedParams<TParams> {
	program: string;
	instruction: string;
	params: TParams;
	priority?: Priority;
	maxLatency?: number; // ms
}

export interface InclusionSignal {
	preconfirmedAtMs: number;
	latencyMs: number;
	status: 'preconfirmed';
}

export interface Reservation {
	id: string;
	slots: number;
	timestamp: number;
	duration: number;
}

export class RaikuLiteClientMock {
	readonly network: 'testnet' | 'devnet';
	readonly mode: 'lite';

	constructor(opts: { network: 'testnet' | 'devnet'; mode: 'lite' }) {
		this.network = opts.network;
		this.mode = opts.mode;
	}

	async executeGuaranteed<TParams>(
		_params: ExecuteGuaranteedParams<TParams>
	): Promise<{ inclusionSignal: InclusionSignal }> {
		const start = performance.now();
		const latencyTarget = Math.min(Math.max(_params.maxLatency ?? 30, 10), 60);
		const jitter = Math.random() * 10 - 5; // ±5ms
		const latency = Math.max(8, Math.round(latencyTarget + jitter));
		await new Promise((r) => setTimeout(r, latency));
		return {
			inclusionSignal: {
				preconfirmedAtMs: Date.now(),
				latencyMs: Math.round(performance.now() - start),
				status: 'preconfirmed',
			},
		};
	}

	async reserveBlockspace(opts: {
		duration: number; // seconds
		bandwidth: 'normal' | 'high';
		participants: number;
		type: 'AoT';
	}): Promise<Reservation> {
		const slots = Math.ceil((opts.duration * (opts.bandwidth === 'high' ? 15 : 6)) / 10);
		await new Promise((r) => setTimeout(r, 80));
		return {
			id: `res_${Math.random().toString(36).slice(2, 10)}`,
			slots,
			timestamp: Date.now(),
			duration: opts.duration,
		};
	}
}



import { useMemo, useState } from 'react';

interface Bid { label: string; bid: number; type: 'AoT' | 'JiT'; }

// Ultra-simplified blockspace auction simulator for matches
export function AuctionSimulator() {
	const [bids, setBids] = useState<Bid[]>([
		{ label: 'Ranked Match A', bid: 8, type: 'AoT' },
		{ label: 'Practice Match', bid: 2, type: 'JiT' },
		{ label: 'Tournament QF', bid: 12, type: 'AoT' },
	]);
	const [capacity, setCapacity] = useState(16);

	const winners = useMemo(() => {
		const sorted = [...bids].sort((a, b) => b.bid - a.bid);
		let used = 0;
		const win: Bid[] = [];
		for (const b of sorted) {
			if (used + 4 <= capacity) { // assume each match uses 4 capacity units
				win.push(b);
				used += 4;
			}
		}
		return win;
	}, [bids, capacity]);

	function addRandomBid(type: 'AoT' | 'JiT') {
		setBids((arr) => [
			...arr,
			{ label: `${type} #${arr.length + 1}`, bid: Math.max(1, Math.round((type === 'AoT' ? 6 : 3) + (Math.random() - 0.5) * 6)), type },
		]);
	}

	const width = 960;
	const height = 160;
	const maxBid = Math.max(12, ...bids.map((b) => b.bid));
	const barW = Math.max(10, Math.min(42, (width - 40) / Math.max(1, bids.length)));

	return (
		<div className="card">
			<h3>Blockspace Auction — Matches Compete for Slots</h3>
			<p style={{ color: 'var(--muted)' }}>
				AoT reservations typically bid higher and secure capacity first; JiT competes for the remainder. This is illustrative only.
			</p>
			<div style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' }}>
				<button className="btn" onClick={() => addRandomBid('AoT')}>Add AoT Bid</button>
				<button className="btn secondary" onClick={() => addRandomBid('JiT')}>Add JiT Bid</button>
				<label style={{ color: 'var(--muted)', fontSize: 12 }}>Capacity</label>
				<input type="range" min={8} max={32} value={capacity} onChange={(e) => setCapacity(parseInt(e.target.value, 10))} />
				<span className="pill">{capacity} units</span>
			</div>
			<svg width={width} height={height} style={{ width: '100%', height, marginTop: 10 }}>
				<rect x={0} y={0} width={width} height={height} fill="#0e1220" rx={10} />
				{bids.map((b, i) => {
					const x = 20 + i * barW;
					const h = Math.max(6, (b.bid / maxBid) * (height - 50));
					const y = height - 20 - h;
					const color = b.type === 'AoT' ? '#6ee7ff' : '#9b8cff';
					const isWinner = winners.includes(b);
					return (
						<g key={i}>
							<rect x={x} y={y} width={barW - 4} height={h} fill={color} opacity={isWinner ? 1 : 0.45} />
							<text x={x} y={height - 6} fontSize={10} fill="#a8b3c7">{b.label}</text>
							<title>{`${b.label} · bid ${b.bid} · ${isWinner ? 'winner' : 'loser'}`}</title>
						</g>
					);
				})}
			</svg>
			<p style={{ color: 'var(--muted)' }}>
				Winners (opaque) fit under current capacity. Reserving ahead of time locks capacity for key matches.
			</p>
		</div>
	);
}



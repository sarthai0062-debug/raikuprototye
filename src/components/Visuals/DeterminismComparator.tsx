import { useMemo, useState } from 'react';
import { RaikuLiteClientMock } from '../../raikuMock';

interface ActionPoint { tClick: number; tConfirm: number; success: boolean; via: 'Raiku' | 'Baseline'; }

export function DeterminismComparator() {
	const raiku = useMemo(() => new RaikuLiteClientMock({ network: 'testnet', mode: 'lite' }), []);
	const [points, setPoints] = useState<ActionPoint[]>([]);
	const [mode, setMode] = useState<'Raiku' | 'Baseline'>('Raiku');

	async function trigger() {
		const t0 = performance.now();
		if (mode === 'Raiku') {
			const tx = await raiku.executeGuaranteed({ program: 'GAME', instruction: 'cast', params: {}, priority: 'high', maxLatency: 28 });
			setPoints((p) => [...p, { tClick: t0, tConfirm: performance.now(), success: true, via: 'Raiku' }]);
			return;
		}
		// Baseline: variable latency and occasional failure
		const fail = Math.random() < 0.2;
		const latency = 150 + Math.random() * 600;
		await new Promise((r) => setTimeout(r, latency));
		setPoints((p) => [...p, { tClick: t0, tConfirm: performance.now(), success: !fail, via: 'Baseline' }]);
	}

	const rows = points.slice(-15).reverse();
	return (
		<div className="card">
			<h3>Determinism Comparator</h3>
			<p style={{ color: 'var(--muted)' }}>
				Switch between Raiku and Baseline and fire actions. With Raiku, confirmations cluster tightly; baseline jitters and sometimes fails.
			</p>
			<div style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' }}>
				<label className="pill">Mode</label>
				<select value={mode} onChange={(e) => setMode(e.target.value as 'Raiku' | 'Baseline')}>
					<option>Raiku</option>
					<option>Baseline</option>
				</select>
				<button className="btn" onClick={trigger}>Fire Action</button>
			</div>
			<table style={{ width: '100%', fontSize: 13, marginTop: 10, borderCollapse: 'collapse' }}>
				<thead>
					<tr style={{ color: 'var(--muted)' }}>
						<th style={{ textAlign: 'left', padding: '6px 8px' }}>Via</th>
						<th style={{ textAlign: 'left', padding: '6px 8px' }}>Latency</th>
						<th style={{ textAlign: 'left', padding: '6px 8px' }}>Status</th>
					</tr>
				</thead>
				<tbody>
					{rows.map((r, i) => {
						const ms = Math.round(r.tConfirm - r.tClick);
						return (
							<tr key={i} style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}>
								<td style={{ padding: '6px 8px' }}>{r.via}</td>
								<td style={{ padding: '6px 8px' }}>{ms}ms</td>
								<td style={{ padding: '6px 8px', color: r.success ? '#4ade80' : '#ef4444' }}>{r.success ? 'success' : 'failed'}</td>
							</tr>
						);
					})}
				</tbody>
			</table>
		</div>
	);
}



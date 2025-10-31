import { useMemo, useState } from 'react';
import { RaikuLiteClientMock } from '../../raikuMock';

interface Trial {
	type: 'Raiku' | 'Baseline';
	ms: number;
	success: boolean;
}

export function LatencyLab() {
	const raiku = useMemo(() => new RaikuLiteClientMock({ network: 'testnet', mode: 'lite' }), []);
	const [trials, setTrials] = useState<Trial[]>([]);
	const [busy, setBusy] = useState(false);

	function exportCsv() {
		const header = 'type,ms,success\n';
		const rows = trials.map((t) => `${t.type},${t.ms},${t.success ? '1' : '0'}`).join('\n');
		const blob = new Blob([header + rows], { type: 'text/csv' });
		const url = URL.createObjectURL(blob);
		const a = document.createElement('a');
		a.href = url;
		a.download = 'latency_lab_trials.csv';
		a.click();
		URL.revokeObjectURL(url);
	}

	async function runRaikuTrial() {
		setBusy(true);
		const t0 = performance.now();
		const tx = await raiku.executeGuaranteed({
			program: 'GAME',
			instruction: 'cast',
			params: {},
			priority: 'high',
			maxLatency: 28,
		});
		const ms = performance.now() - t0;
		setTrials((arr) => [...arr, { type: 'Raiku', ms: Math.round(ms), success: true }]);
		setBusy(false);
	}

	async function runBaselineTrial() {
		setBusy(true);
		const t0 = performance.now();
		// Simulate baseline Solana under congestion: 25% fail, 200–1000ms latency
		const fail = Math.random() < 0.25;
		const latency = 200 + Math.random() * 800;
		await new Promise((r) => setTimeout(r, latency));
		const ms = performance.now() - t0;
		setTrials((arr) => [...arr, { type: 'Baseline', ms: Math.round(ms), success: !fail }]);
		setBusy(false);
	}

	const raikuTrials = trials.filter((t) => t.type === 'Raiku');
	const baseTrials = trials.filter((t) => t.type === 'Baseline');
	const avg = (list: Trial[]) => (list.length ? Math.round(list.reduce((a, b) => a + b.ms, 0) / list.length) : 0);
	const rate = (list: Trial[]) => (list.length ? Math.round((list.filter((t) => t.success).length / list.length) * 1000) / 10 : 0);

	return (
		<div className="card">
			<h3>Latency Lab — Click-to-Preconfirm</h3>
			<p style={{ color: 'var(--muted)' }}>
				Run trials and compare Raiku's pre-confirm times against a baseline under congestion.
			</p>
			<div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' }}>
				<button className="btn" onClick={runRaikuTrial} disabled={busy}>Run Raiku Trial</button>
				<button className="btn secondary" onClick={runBaselineTrial} disabled={busy}>Run Baseline Trial</button>
				<button className="btn secondary" onClick={() => setTrials([])} disabled={busy}>Reset</button>
				<button className="btn secondary" onClick={exportCsv} disabled={!trials.length}>Export CSV</button>
			</div>
			<div className="kpi" style={{ marginTop: 12 }}>
				<div className="tile">
					<div className="value">{avg(raikuTrials)}ms</div>
					<div className="label">Raiku Avg Pre-confirm</div>
				</div>
				<div className="tile">
					<div className="value">{rate(raikuTrials)}%</div>
					<div className="label">Raiku Success Rate</div>
				</div>
				<div className="tile">
					<div className="value">{avg(baseTrials)}ms</div>
					<div className="label">Baseline Avg Confirm</div>
				</div>
				<div className="tile">
					<div className="value">{rate(baseTrials)}%</div>
					<div className="label">Baseline Success Rate</div>
				</div>
			</div>
			<BarChart trials={trials} />
		</div>
	);
}

function BarChart({ trials }: { trials: Trial[] }) {
	const width = 960;
	const height = 160;
	const maxMs = Math.max(1000, ...trials.map((t) => t.ms));
	const barW = Math.max(6, Math.min(26, (width - 40) / Math.max(1, trials.length)));
	return (
		<svg width={width} height={height} style={{ width: '100%', height, marginTop: 12 }}>
			<rect x={0} y={0} width={width} height={height} fill="#0e1220" rx={10} />
			{trials.map((t, i) => {
				const h = Math.max(4, (t.ms / maxMs) * (height - 50));
				const x = 20 + i * barW;
				const y = height - 20 - h;
				const color = t.type === 'Raiku' ? (t.success ? '#4ade80' : '#f59e0b') : t.success ? '#9b8cff' : '#ef4444';
				return (
					<g key={i}>
						<rect x={x} y={y} width={barW - 2} height={h} fill={color} />
						<title>{`${t.type} · ${t.ms}ms · ${t.success ? 'success' : 'failed'}`}</title>
					</g>
				);
			})}
			<text x={20} y={14} fontSize={11} fill="#a8b3c7">Latency distribution</text>
		</svg>
	);
}



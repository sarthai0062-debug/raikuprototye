import { useEffect, useRef, useState } from 'react';

export function Metrics() {
	const [successRate, setSuccessRate] = useState(99.8);
	const [avgConfirm, setAvgConfirm] = useState(28);
	const [cost, setCost] = useState(0.0001);
	const tickRef = useRef<number | null>(null);

	useEffect(() => {
		// Lightweight animated jitter for dashboard realism
		tickRef.current = window.setInterval(() => {
			setSuccessRate((v) => Math.min(99.95, Math.max(99.7, v + (Math.random() - 0.5) * 0.08)));
			setAvgConfirm((v) => Math.min(32, Math.max(24, v + (Math.random() - 0.5) * 0.6)));
			setCost((v) => Math.min(0.00012, Math.max(0.00008, v + (Math.random() - 0.5) * 0.000002)));
		}, 1200);
		return () => {
			if (tickRef.current) window.clearInterval(tickRef.current);
		};
	}, []);

	return (
		<section id="metrics" className="section">
			<div className="container">
				<h2 style={{ marginTop: 0 }}>Performance Metrics</h2>
				<p style={{ color: 'var(--muted)' }}>
					Targets based on PRD demonstration goals and docs: high success, low latency,
					and cost efficiency under load.
				</p>
				<div className="kpi" style={{ marginTop: 12 }}>
					<div className="tile">
						<div className="value">{successRate.toFixed(2)}%</div>
						<div className="label">Tx Success Rate (with Raiku)</div>
					</div>
					<div className="tile">
						<div className="value">{avgConfirm.toFixed(0)}ms</div>
						<div className="label">Avg Pre-confirmation</div>
					</div>
					<div className="tile">
						<div className="value">{cost.toFixed(5)} SOL</div>
						<div className="label">Estimated Cost / Action</div>
					</div>
					<div className="tile">
						<div className="value">3 min</div>
						<div className="label">Reserved Match Window (AoT)</div>
					</div>
				</div>
			</div>
		</section>
	);
}



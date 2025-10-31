import { useEffect, useMemo, useRef, useState } from 'react';

interface SlotEvent {
	label: string;
	t: number; // ms from start
	reserved: boolean;
}

// Simple deterministic slot scheduler visualization
export function SlotTimeline() {
	const [now, setNow] = useState(0);
	const startRef = useRef<number | null>(null);
	const [events, setEvents] = useState<SlotEvent[]>([]);
	const [reservedWindows, setReservedWindows] = useState<Array<{ start: number; end: number }>>([
		{ start: 2000, end: 2000 + 180000 }, // example 3-min window starting at t=2s
	]);

	useEffect(() => {
		const id = window.setInterval(() => {
			if (startRef.current == null) startRef.current = performance.now();
			setNow(performance.now() - startRef.current);
		}, 100);
		return () => window.clearInterval(id);
	}, []);

	function addAction(reserved: boolean) {
		setEvents((e) => [
			...e,
			{ label: reserved ? 'AoT Action' : 'JiT Action', t: now, reserved },
		]);
	}

	const width = 960;
	const height = 140;
	const [timelineMs, setTimelineMs] = useState(20000); // viewport width
	const pxPerMs = width / timelineMs;

	const visibleEvents = useMemo(() => {
		const t0 = Math.max(0, now - timelineMs);
		return events.filter((e) => e.t >= t0);
	}, [events, now]);

	const visibleWindows = useMemo(() => {
		const t0 = Math.max(0, now - timelineMs);
		return reservedWindows
			.map((w) => ({ start: Math.max(w.start, t0), end: Math.max(Math.min(w.end, t0 + timelineMs), t0) }))
			.filter((w) => w.end > w.start);
	}, [reservedWindows, now]);

	return (
		<div className="card">
			<h3>Deterministic Slot Scheduling</h3>
			<p style={{ color: 'var(--muted)', marginTop: 4, marginBottom: 8 }}>Generated visual</p>
			<div style={{ display: 'flex', gap: 8, alignItems: 'center', marginBottom: 8, flexWrap: 'wrap' }}>
				<label className="pill">Viewport</label>
				<select value={timelineMs} onChange={(e) => setTimelineMs(parseInt(e.target.value, 10))}>
					<option value={10000}>10s</option>
					<option value={20000}>20s</option>
					<option value={60000}>60s</option>
				</select>
			</div>
			<svg width={width} height={height} style={{ width: '100%', height }}>
				<rect x={0} y={0} width={width} height={height} fill="#0e1220" rx={10} />
				{/* reserved windows */}
				{visibleWindows.map((w, i) => {
					const x = (w.start - (now - timelineMs)) * pxPerMs;
					const x2 = (w.end - (now - timelineMs)) * pxPerMs;
					return (
						<rect key={i} x={x} y={20} width={Math.max(2, x2 - x)} height={40} fill="rgba(110,231,255,0.15)" stroke="rgba(110,231,255,0.5)" />
					);
				})}
				{/* timeline ticks: lighter density for readability */}
				{(() => {
					const majorEveryMs = 5000; // 5s major ticks
					const minorEveryMs = 1000; // 1s minor ticks (very faint)
					const count = Math.ceil(timelineMs / 1000) + 1;
					const t0 = now - timelineMs;
					const lines: JSX.Element[] = [];
					for (let i = 0; i < count; i++) {
						const t = i * 1000;
						const x = (t) * pxPerMs;
						const isMajor = (t % majorEveryMs) === 0;
						lines.push(
							<line key={`tick-${i}`} x1={x} y1={isMajor ? 66 : 70} x2={x} y2={height - 10} stroke={isMajor ? 'rgba(255,255,255,0.14)' : 'rgba(255,255,255,0.06)'} />
						);
					}
					return lines;
				})()}
				{/* events: show fewer labels to avoid clutter */}
				{(() => {
					let lastLabeledX = -Infinity;
					const minLabelGapPx = 64;
					return visibleEvents.map((e, i) => {
						const x = (e.t - (now - timelineMs)) * pxPerMs;
						const showLabel = x - lastLabeledX >= minLabelGapPx && (i % 3 === 0);
						if (showLabel) lastLabeledX = x;
						return (
							<g key={i}>
								<circle cx={x} cy={95} r={6} fill={e.reserved ? '#6ee7ff' : '#9b8cff'} />
								{showLabel && (
									<text x={x + 8} y={100} fontSize={11} fill="#d6e5ff">{e.label}</text>
								)}
							</g>
						);
					});
				})()}
			</svg>
			<div style={{ display: 'flex', gap: 8, marginTop: 10, flexWrap: 'wrap' }}>
				<button className="btn" onClick={() => addAction(true)}>Trigger AoT Action</button>
				<button className="btn secondary" onClick={() => addAction(false)}>Trigger JiT Action</button>
				<button
					className="btn secondary"
					onClick={() => setReservedWindows((w) => [...w, { start: now + 3000, end: now + 3000 + 60000 }])}
				>
					Reserve 60s Window (from now +3s)
				</button>
			</div>
			<p style={{ color: 'var(--muted)', marginTop: 12 }}>
				Blue bars indicate AoT-reserved windows for matches; events landing inside are guaranteed by Raiku's coordination engine.
			</p>
		</div>
	);
}



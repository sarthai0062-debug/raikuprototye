import { SlotTimeline } from './SlotTimeline';
import { LatencyLab } from './LatencyLab';
import { AuctionSimulator } from './AuctionSimulator';
import { DeterminismComparator } from './DeterminismComparator';
// import { Blueprint } from './Blueprint';

export function VisualsSection() {
	return (
		<section id="visuals" className="section">
			<div className="container">
				<h2 style={{ marginTop: 0 }}>Visual Simulations & Blueprints</h2>
				<p style={{ color: 'var(--muted)' }}>
					Make Raiku’s primitives tangible: deterministic slot scheduling, latency measurement,
					blockspace auctions for matches, and a step-by-step integration blueprint.
				</p>
				<div className="grid-2" style={{ marginTop: 10 }}>
					<div style={{ display: 'grid', gap: 12 }}>
						<SlotTimeline />
						<LatencyLab />
					</div>
					<div style={{ display: 'grid', gap: 12 }}>
						<AuctionSimulator />
						<DeterminismComparator />
					</div>
				</div>
			</div>
		</section>
	);
}



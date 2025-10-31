export function UseCases() {
	return (
		<section id="use-cases" className="section">
			<div className="container grid-2">
				<div>
					<h2 style={{ marginTop: 0 }}>Use Cases</h2>
					<ul className="list">
						<li>Finance: Liquidations and HFT with guaranteed inclusion</li>
						<li>AI & Agents: Coordinated compute with predictable bandwidth</li>
						<li>DePIN: Real-time coordination across distributed hardware</li>
						<li>Gaming: Tournament-grade reliability and instant rewards</li>
					</ul>
				</div>
				<div className="card">
					<h3>Competitive Gaming Fit</h3>
					<p style={{ color: 'var(--muted)' }}>
						Guaranteed timing windows and deterministic execution make ranked matches and
						eSports viable on Solana.
					</p>
					<ul className="list">
						<li>3-minute rounds with AoT-reserved bandwidth</li>
						<li>Instant reward settlement on-chain</li>
						<li>Cross-game assets via global accounts</li>
					</ul>
				</div>
			</div>
		</section>
	);
}



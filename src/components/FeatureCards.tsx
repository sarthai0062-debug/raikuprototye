export function FeatureCards() {
	const features = [
		{
			title: 'Guaranteed Inclusion',
			desc:
				'Raiku ensures transactions land in guaranteed windows using Solana validators with a sidecar.',
		},
		{
			title: 'Sub-30ms Pre-confirmations',
			desc:
				'JiT execution returns pre-confirmation signals in under 30ms for instant player feedback.',
		},
		{
			title: 'Ahead-of-Time Reservations',
			desc:
				'Reserve blockspace for tournaments and ranked matches up to 60s in advance.',
		},
		{
			title: 'Deterministic Execution',
			desc:
				'Game logic follows deterministic timing rules rather than network congestion patterns.',
		},
		{
			title: 'Global Accounts',
			desc:
				'Coordinate shared state and external execution environments for cross-game assets.',
		},
		{
			title: 'Slot Marketplace',
			desc:
				'A fair and efficient market (siQoS) to secure priority blockspace when it matters.',
		},
	];

	return (
		<section id="features" className="section">
			<div className="container">
				<h2 style={{ marginTop: 0 }}>Core Capabilities</h2>
				<p className="" style={{ color: 'var(--muted)' }}>
					Built on Raiku’s coordination engine, slot marketplace, and validator sidecar.
				</p>
				<div className="cards">
					{features.map((f) => (
						<div className="card" key={f.title}>
							<h3>{f.title}</h3>
							<p>{f.desc}</p>
						</div>
					))}
				</div>
			</div>
		</section>
	);
}



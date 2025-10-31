export function Architecture() {
	return (
		<section id="architecture" className="section">
			<div className="container">
				<div>
					<h2 style={{ marginTop: 0 }}>Architecture</h2>
					<ul className="list">
						<li>
							<strong>Client (ChainArena)</strong> — React + Phaser.js with Solana Web3; JiT
							actions via Raiku Lite for sub-30ms pre-confirms.
						</li>
						<li>
							<strong>Coordination</strong> — Raiku schedules transactions, signals pre-confirmation,
							and reserves AoT blockspace for competitive matches.
						</li>
						<li>
							<strong>Settlement</strong> — Inclusion guaranteed on Solana through a validator sidecar
							plugin.
						</li>
					</ul>
				</div>
			</div>
		</section>
	);
}



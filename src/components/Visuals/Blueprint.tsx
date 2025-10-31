export function Blueprint() {
	return (
		<div className="card">
			<h3>Integration Blueprint — Game → Raiku → Solana</h3>
			<div className="code" aria-label="Blueprint Diagram">
{`Client (React + Phaser)
  ├─ Wallet (Phantom/Solflare)
  ├─ Raiku Lite SDK (JiT)
  └─ Match UI (AoT reservation)

Backend (Node/WS - optional)
  ├─ Matchmaking
  ├─ State Broadcast
  └─ Metrics & Replays

Raiku Coordination Engine
  ├─ Slot Auction & Scheduling
  ├─ Pre-confirm Signals (<30ms)
  └─ Guaranteed Inclusion

Solana Validators (+ Raiku Sidecar)
  ├─ Game Programs (Anchor)
  └─ Settlement & Finality
`}
			</div>
			<ol className="list" style={{ marginTop: 10 }}>
				<li>Install SDK, connect wallet, init Raiku client</li>
				<li>Use JiT for abilities; AoT for competitive matches</li>
				<li>Optimistic UI + preconfirm signal; broadcast state</li>
				<li>Settle on-chain; track metrics and replays</li>
			</ol>
			<p style={{ color: 'var(--muted)' }}>
				Docs: <a href="https://docs.raiku.com/" target="_blank" rel="noreferrer">docs.raiku.com</a>
			</p>
		</div>
	);
}



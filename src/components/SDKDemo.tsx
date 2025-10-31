import { useMemo, useState } from 'react';
import { RaikuLiteClientMock } from '../raikuMock';

export function SDKDemo() {
	const raiku = useMemo(
		() => new RaikuLiteClientMock({ network: 'testnet', mode: 'lite' }),
		[]
	);
	const [casting, setCasting] = useState(false);
	const [lastLatency, setLastLatency] = useState<number | null>(null);
	const [reservationId, setReservationId] = useState<string | null>(null);
	const [reserved, setReserved] = useState(0);

	async function castAbility() {
		setCasting(true);
		const tx = await raiku.executeGuaranteed({
			program: 'GAME_PROGRAM_ID',
			instruction: 'cast_ability',
			params: { heroId: 1, abilityId: 2, targetId: 'enemy-3' },
			priority: 'high',
			maxLatency: 30,
		});
		setLastLatency(tx.inclusionSignal.latencyMs);
		setCasting(false);
	}

	async function reserveAot() {
		const res = await raiku.reserveBlockspace({
			duration: 180,
			bandwidth: 'high',
			participants: 10,
			type: 'AoT',
		});
		setReservationId(res.id);
		setReserved(res.slots);
	}

	return (
		<section id="demo" className="section">
		<div className="container">
				<div>
					<h2 style={{ marginTop: 0 }}>SDK Demo (Mocked)</h2>
					<p style={{ color: 'var(--muted)' }}>
						Simulated JiT execution and AoT reservation to illustrate the Raiku
						developer experience described in docs.
					</p>
					<div className="card" style={{ marginTop: 12 }}>
						<h3>Just-in-Time Ability Cast</h3>
						<p className="" style={{ color: 'var(--muted)' }}>
							Click to submit a guaranteed action. You should see a
							pre-confirmation in ~30ms.
						</p>
						<div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
							<button className="btn" onClick={castAbility} disabled={casting}>
								{casting ? 'Casting…' : 'Cast Ability'}
							</button>
							{lastLatency !== null && (
								<span className="pill" style={{ borderColor: 'rgba(110,231,255,0.4)' }}>
									⚡ Pre-confirmed in {lastLatency}ms
								</span>
							)}
						</div>
					</div>

					<div className="card" style={{ marginTop: 12 }}>
						<h3>Ahead-of-Time Reservation</h3>
						<p className="" style={{ color: 'var(--muted)' }}>
							Reserve blockspace for a 3-minute ranked match with high bandwidth.
						</p>
						<div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
							<button className="btn secondary" onClick={reserveAot}>
								Reserve AoT
							</button>
							{reservationId && (
								<span className="pill" style={{ borderColor: 'rgba(155,140,255,0.4)' }}>
									✓ {reservationId} · {reserved} slots
								</span>
							)}
						</div>
					</div>
				</div>

				{/* Code sample removed per request */}
			</div>
		</section>
	);
}



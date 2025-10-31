# ChainArena · Raiku Gaming Prototype

A simple one-page React app that showcases how Raiku enables deterministic, competitive-grade blockchain gaming with guaranteed inclusion, sub-30ms pre-confirmations, and Ahead-of-Time (AoT) blockspace reservations.

- Live sections: Hero, Core Capabilities, Architecture, SDK Demo (mocked), Use Cases, Metrics, Roadmap
- Mocked `RaikuLiteClient` simulates JiT execution and AoT reservation for interactive demo

## Getting Started

```bash
npm install
npm run dev
```

Then open the printed local URL (default `http://localhost:5173`).

## Tech
- React + Vite + TypeScript
- Minimal CSS (no framework) for responsive layout

## References
- Website: [Raiku](https://www.raiku.com/)
- Docs: [docs.raiku.com](https://docs.raiku.com/)
- PRD: `raiku-gaming-prd.md`

## Notes
- The SDK demo uses a lightweight mock (`src/raikuMock.ts`) to illustrate developer ergonomics. Replace with real Raiku Lite SDK when ready.
- Architecture, metrics, and feature content align with the provided PRD and public docs.



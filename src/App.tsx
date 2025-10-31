import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { FeatureCards } from './components/FeatureCards';
import { Architecture } from './components/Architecture';
import { SDKDemo } from './components/SDKDemo';
import { UseCases } from './components/UseCases';
import { Metrics } from './components/Metrics';
import { Roadmap } from './components/Roadmap';
import { Footer } from './components/Footer';
import { VisualsSection } from './components/Visuals';

export default function App() {
	return (
		<div className="app">
			<Header />
			<main>
				<Hero />
				<FeatureCards />
				<Architecture />
				<SDKDemo />
				<VisualsSection />
				<UseCases />
				<Metrics />
				<Roadmap />
			</main>
			<Footer />
		</div>
	);
}



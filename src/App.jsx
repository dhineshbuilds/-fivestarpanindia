import { useState } from 'react';
import Navbar from './components/Navbar';
import HeroBanner from './components/HeroBanner';
import TickerStrip from './components/TickerStrip';
import BusinessShowcase from './components/BusinessShowcase';
import CommunityAppsHub from './components/CommunityAppsHub';
import QualityStandards from './components/QualityStandards';
import ImpactBand from './components/ImpactBand';
import CommunityStories from './components/CommunityStories';
import Footer from './components/Footer';

export default function App() {
  const [activeVerticalId, setActiveVerticalId] = useState(null);

  return (
    <div className="app-shell">
      <Navbar />
      <main>
        <HeroBanner onSelectVertical={setActiveVerticalId} />
        <TickerStrip />
        <BusinessShowcase
          activeVerticalId={activeVerticalId}
          onSelectVertical={setActiveVerticalId}
        />
        <CommunityAppsHub />
        <QualityStandards />
        <ImpactBand />
        <CommunityStories />
      </main>
      <Footer />
    </div>
  );
}

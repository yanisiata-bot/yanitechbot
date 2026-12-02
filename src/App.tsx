import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ServicesPillars } from './components/ServicesPillars';
import { LiveSandbox } from './components/LiveSandbox';
import { PricingCatalog } from './components/PricingCatalog';
import { InstagramShowcase } from './components/InstagramShowcase';
import { PortfolioShowcase } from './components/PortfolioShowcase';
import { WorkflowAndFooter } from './components/WorkflowAndFooter';
import { ContactModal } from './components/ContactModal';
import { TechDoodleStarfield } from './components/TechDoodleStarfield';

export const App: React.FC = () => {
  const [contactOpen, setContactOpen] = useState(false);
  const [contactMsg, setContactMsg] = useState<string | undefined>(undefined);

  const handleOpenContact = (msg?: string) => {
    setContactMsg(msg);
    setContactOpen(true);
  };

  return (
    <div className="relative min-h-screen bg-[#0A1128] text-slate-100">
      <TechDoodleStarfield />
      <Navbar onOpenContact={handleOpenContact} />
      <main id="main" className="relative z-[2]">
        <HeroSection />
        <ServicesPillars />
        <LiveSandbox />
        <PricingCatalog />
        <InstagramShowcase />
        <PortfolioShowcase />
        <WorkflowAndFooter />
      </main>
      <ContactModal
        open={contactOpen}
        onClose={() => setContactOpen(false)}
        initialMessage={contactMsg}
      />
    </div>
  );
};

export default App;

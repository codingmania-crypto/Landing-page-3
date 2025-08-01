import React, { useState } from 'react';
import Starfield from './Starfield';
import HeroSection from './HeroSection';
import EventOverview from './EventOverview';
import TicketPackages from './TicketPackages';
import SeatsRemaining from './SeatsRemaining';
import ApplicationForm from './ApplicationForm';
import Footer from './Footer';

const MainApp: React.FC = () => {
  const [selectedPackage, setSelectedPackage] = useState('voyager');

  const scrollToForm = () => {
    document.getElementById('applicationForm')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-black text-white relative overflow-hidden">
      <Starfield />
      <HeroSection onApplyClick={scrollToForm} />
      <EventOverview />
      <TicketPackages selectedPackage={selectedPackage} onPackageChange={setSelectedPackage} />
      <SeatsRemaining />
      <ApplicationForm selectedPackage={selectedPackage} />
      <Footer />
    </div>
  );
};

export default MainApp;
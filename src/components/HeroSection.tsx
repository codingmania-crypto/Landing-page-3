import React from 'react';
import { Button } from '@/components/ui/button';

interface HeroSectionProps {
  onApplyClick: () => void;
}

const HeroSection: React.FC<HeroSectionProps> = ({ onApplyClick }) => {
  return (
    <section className="relative z-10 min-h-screen flex items-center justify-center text-center px-4">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-6xl md:text-8xl font-bold mb-6 bg-gradient-to-r from-yellow-400 via-yellow-300 to-yellow-500 bg-clip-text text-transparent animate-pulse">
          Dubai Crypto Odyssey
        </h1>
        <div className="text-xl md:text-2xl text-gray-300 mb-8 font-light tracking-wide">
          100 Visionaries. 1 Yacht. Infinite Alpha.
        </div>
        <div className="text-lg text-gray-400 mb-12 max-w-2xl mx-auto leading-relaxed">
          Join the most exclusive crypto gathering in Dubai aboard a luxury mega-yacht. 
          Where the future of Web3 sets sail on August 30, 2025.
        </div>
        <Button
          onClick={onApplyClick}
          className="bg-gradient-to-r from-yellow-400 to-yellow-600 hover:from-yellow-500 hover:to-yellow-700 text-black font-bold py-4 px-8 text-lg rounded-full transition-all duration-300 transform hover:scale-105 hover:shadow-2xl hover:shadow-yellow-400/50"
        >
          Apply Now
        </Button>
      </div>
    </section>
  );
};

export default HeroSection;
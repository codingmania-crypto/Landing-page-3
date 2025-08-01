import React from 'react';

const EventOverview: React.FC = () => {
  return (
    <section className="relative z-10 py-20 px-4">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-4xl md:text-5xl font-bold mb-8 text-white">
          An Exclusive <span className="text-yellow-400">Crypto Elite</span> Experience
        </h2>
        <div className="text-lg text-gray-300 leading-relaxed space-y-6">
          <p>
            Dubai Crypto Odyssey is a one-night voyage uniting 100 hand-picked visionaries – 
            from founders and whales to VCs and influencers – aboard a luxury mega-yacht.
          </p>
          <p>
            Amidst gourmet dining and Dubai's stunning skyline views, guests will network, 
            collaborate, and share alpha in an intimate setting no conference can match.
          </p>
          <div className="grid md:grid-cols-3 gap-8 mt-12">
            <div className="bg-black/50 backdrop-blur-sm border border-yellow-400/20 rounded-lg p-6">
              <div className="text-yellow-400 text-2xl mb-3">🍽️</div>
              <h3 className="text-xl font-semibold text-white mb-2">Gourmet Dining</h3>
              <p className="text-gray-400">Premium cuisine and unlimited luxury beverages</p>
            </div>
            <div className="bg-black/50 backdrop-blur-sm border border-yellow-400/20 rounded-lg p-6">
              <div className="text-yellow-400 text-2xl mb-3">🎤</div>
              <h3 className="text-xl font-semibold text-white mb-2">Live Alpha Sessions</h3>
              <p className="text-gray-400">Exclusive insights from industry leaders</p>
            </div>
            <div className="bg-black/50 backdrop-blur-sm border border-yellow-400/20 rounded-lg p-6">
              <div className="text-yellow-400 text-2xl mb-3">🤝</div>
              <h3 className="text-xl font-semibold text-white mb-2">Elite Networking</h3>
              <p className="text-gray-400">Connect with crypto's most influential minds</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default EventOverview;
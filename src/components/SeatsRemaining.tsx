import React from 'react';

const SeatsRemaining: React.FC = () => {
  const totalSeats = 100;
  const seatsFilled = 7;
  const seatsRemaining = totalSeats - seatsFilled;

  return (
    <div className="relative z-10 py-8">
      <div className="max-w-4xl mx-auto text-center">
        <div className="inline-block bg-gradient-to-r from-red-600 to-red-500 text-white px-8 py-4 rounded-full border-2 border-red-400 shadow-lg shadow-red-500/30 animate-pulse">
          <div className="text-lg font-bold">
            ⚡ Only <span className="text-yellow-300 text-xl">{seatsRemaining}</span> of {totalSeats} seats remaining! ⚡
          </div>
          <div className="text-sm mt-1 opacity-90">
            Secure your spot before it's too late
          </div>
        </div>
      </div>
    </div>
  );
};

export default SeatsRemaining;
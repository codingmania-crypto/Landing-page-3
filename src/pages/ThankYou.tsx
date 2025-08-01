import React from 'react';
import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';
import Starfield from '@/components/Starfield';
import Footer from '@/components/Footer';

const ThankYou: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-black text-white relative overflow-hidden">
      <Starfield />
      
      <div className="relative z-10 min-h-screen flex items-center justify-center px-4">
        <div className="max-w-2xl mx-auto text-center">
          <div className="text-6xl mb-8 animate-bounce">✨</div>
          
          <h1 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-yellow-400 via-yellow-300 to-yellow-500 bg-clip-text text-transparent">
            Thank You for Your Application!
          </h1>
          
          <div className="text-lg text-gray-300 mb-8 leading-relaxed space-y-4">
            <p>
              Your submission has been received. Our team will review your information 
              and get back to you shortly.
            </p>
            <p>
              We appreciate your interest in the Dubai Crypto Odyssey — where the future 
              of Web3 sets sail.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
            <a 
              href="#" 
              className="flex items-center space-x-2 bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-full transition-colors duration-300"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>📱</span>
              <span>Join our Telegram</span>
            </a>
            <a 
              href="#" 
              className="flex items-center space-x-2 bg-gray-800 hover:bg-gray-700 px-6 py-3 rounded-full transition-colors duration-300"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>𝕏</span>
              <span>Follow us on X</span>
            </a>
          </div>

          <Button
            onClick={() => navigate('/')}
            variant="outline"
            className="border-yellow-400/50 text-yellow-400 hover:bg-yellow-400/10"
          >
            Back to Homepage
          </Button>
        </div>
      </div>
      
      <Footer />
    </div>
  );
};

export default ThankYou;
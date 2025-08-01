import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="relative z-10 bg-black/80 backdrop-blur-sm border-t border-yellow-400/20 py-8">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <div className="text-gray-400 text-center md:text-left">
            <p>&copy; 2025 Dubai Crypto Odyssey. All rights reserved.</p>
          </div>
          
          <div className="flex items-center space-x-6">
            <a 
              href="#" 
              className="text-yellow-400 hover:text-yellow-300 transition-colors duration-300 flex items-center space-x-2"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="text-xl">📱</span>
              <span>Join Telegram</span>
            </a>
            <a 
              href="#" 
              className="text-yellow-400 hover:text-yellow-300 transition-colors duration-300 flex items-center space-x-2"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="text-xl">𝕏</span>
              <span>Follow on X</span>
            </a>
          </div>
          
          <div className="flex space-x-4 text-sm text-gray-500">
            <a href="#" className="hover:text-yellow-400 transition-colors">Terms</a>
            <a href="#" className="hover:text-yellow-400 transition-colors">Privacy</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
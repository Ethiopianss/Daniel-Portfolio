import React, { useState } from 'react';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="bg-amber-50/98 backdrop-blur-sm shadow-lg fixed w-full top-0 z-50 border-b border-amber-200">
      <nav className="container mx-auto px-6 py-4">
        <div className="flex justify-between items-center">
          <div className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-gradient-to-r from-amber-600 to-orange-700 rounded-full flex items-center justify-center shadow-md">
              <span className="text-white font-bold text-lg">DK</span>
            </div>
            <div className="relative w-40 h-8 overflow-hidden">
              <div className="absolute whitespace-nowrap text-xl font-bold animate-slide-text bg-gradient-to-r from-purple-500 via-pink-500 via-blue-500 via-green-500 via-yellow-500 via-orange-500 to-red-500 bg-clip-text text-transparent animate-rainbow-colors">
                Daniel Kabe
              </div>
            </div>
          </div>
          
          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-8">
            <a href="#home" className="text-amber-800 hover:text-orange-700 transition duration-300 font-medium relative group">
              Home
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-amber-600 to-orange-700 group-hover:w-full transition-all duration-300"></span>
            </a>
            <a href="#about" className="text-amber-800 hover:text-orange-700 transition duration-300 font-medium relative group">
              About
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-amber-600 to-orange-700 group-hover:w-full transition-all duration-300"></span>
            </a>
            <a href="#projects" className="text-amber-800 hover:text-orange-700 transition duration-300 font-medium relative group">
              Projects
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-amber-600 to-orange-700 group-hover:w-full transition-all duration-300"></span>
            </a>
            <a href="#contact" className="text-amber-800 hover:text-orange-700 transition duration-300 font-medium relative group">
              Contact
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-amber-600 to-orange-700 group-hover:w-full transition-all duration-300"></span>
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-amber-800 hover:text-orange-700 focus:outline-none transition duration-300"
            >
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {isMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden mt-4 pb-4 border-t border-gray-100">
            <div className="flex flex-col space-y-3 pt-4">
              <a href="#home" className="text-amber-800 hover:text-orange-700 transition duration-300 font-medium py-2">Home</a>
              <a href="#about" className="text-amber-800 hover:text-orange-700 transition duration-300 font-medium py-2">About</a>
              <a href="#projects" className="text-amber-800 hover:text-orange-700 transition duration-300 font-medium py-2">Projects</a>
              <a href="#contact" className="text-amber-800 hover:text-orange-700 transition duration-300 font-medium py-2">Contact</a>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Header;
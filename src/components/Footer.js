import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-gray-800 text-white py-8">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="mb-4 md:mb-0">
            <p className="text-gray-300">
              © 2024 Daniel Kabe. All rights reserved.
            </p>
          </div>
          <div className="flex space-x-6">
            <button className="text-gray-300 hover:text-white transition duration-300" disabled>
              Privacy Policy
            </button>
            <button className="text-gray-300 hover:text-white transition duration-300" disabled>
              Terms of Service
            </button>
          </div>
        </div>
        <div className="mt-4 pt-4 border-t border-gray-700 text-center">
          <p className="text-gray-400 text-sm">
            Built with React & TailwindCSS
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
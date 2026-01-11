import React from 'react';
import ProfilePicture from './ProfilePicture';

const Hero = () => {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center bg-gradient-to-br from-amber-900 via-yellow-800 to-orange-900 text-white relative overflow-hidden">
      {/* Background Animation */}
      <div className="absolute inset-0 opacity-15">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-yellow-600 rounded-full mix-blend-multiply filter blur-xl animate-pulse"></div>
        <div className="absolute top-1/3 right-1/4 w-64 h-64 bg-amber-600 rounded-full mix-blend-multiply filter blur-xl animate-pulse animation-delay-2000"></div>
        <div className="absolute bottom-1/4 left-1/3 w-64 h-64 bg-orange-600 rounded-full mix-blend-multiply filter blur-xl animate-pulse animation-delay-4000"></div>
      </div>
      
      <div className="container mx-auto px-6 text-center relative z-10">
        <div className="mb-8">
          <ProfilePicture size="w-32 h-32" textSize="text-4xl" />
        </div>
        
        <h1 className="text-5xl md:text-7xl font-bold mb-6">
          <span className="inline-block animate-fade-in-out bg-gradient-to-r from-yellow-400 via-amber-400 to-orange-400 bg-clip-text text-transparent">
            D
          </span>
          <span className="inline-block animate-fade-in-out bg-gradient-to-r from-amber-400 via-orange-400 to-yellow-400 bg-clip-text text-transparent animation-delay-200">
            A
          </span>
          <span className="inline-block animate-fade-in-out bg-gradient-to-r from-orange-400 via-yellow-400 to-amber-400 bg-clip-text text-transparent animation-delay-400">
            N
          </span>
          <span className="inline-block animate-fade-in-out bg-gradient-to-r from-yellow-400 via-amber-400 to-orange-400 bg-clip-text text-transparent animation-delay-600">
            I
          </span>
          <span className="inline-block animate-fade-in-out bg-gradient-to-r from-amber-400 via-orange-400 to-yellow-400 bg-clip-text text-transparent animation-delay-800">
            E
          </span>
          <span className="inline-block animate-fade-in-out bg-gradient-to-r from-orange-400 via-yellow-400 to-amber-400 bg-clip-text text-transparent animation-delay-1000">
            L
          </span>
          <span className="mx-4"></span>
          <span className="inline-block animate-fade-in-out bg-gradient-to-r from-yellow-400 via-amber-400 to-orange-400 bg-clip-text text-transparent animation-delay-1200">
            K
          </span>
          <span className="inline-block animate-fade-in-out bg-gradient-to-r from-amber-400 via-orange-400 to-yellow-400 bg-clip-text text-transparent animation-delay-1400">
            A
          </span>
          <span className="inline-block animate-fade-in-out bg-gradient-to-r from-orange-400 via-yellow-400 to-amber-400 bg-clip-text text-transparent animation-delay-1600">
            B
          </span>
          <span className="inline-block animate-fade-in-out bg-gradient-to-r from-yellow-400 via-amber-400 to-orange-400 bg-clip-text text-transparent animation-delay-1800">
            E
          </span>
        </h1>
        
        <p className="text-xl md:text-2xl mb-4 text-yellow-100 font-medium">
          3rd Year Computer Science Student & Aspiring AI Developer
        </p>
        
        <p className="text-lg mb-8 text-amber-100 max-w-2xl mx-auto leading-relaxed">
          Madda Walabu University | Bale, Robe, Oromia | Web Designer & Future AI Developer | JavaScript • PHP • HTML • CSS
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
          <a
            href="#about"
            className="bg-gradient-to-r from-amber-600 to-orange-700 text-white px-8 py-3 rounded-full font-semibold hover:from-amber-700 hover:to-orange-800 transition duration-300 transform hover:scale-105 shadow-lg"
          >
            About Me
          </a>
          <a
            href="#projects"
            className="border-2 border-yellow-400 text-yellow-300 px-8 py-3 rounded-full font-semibold hover:bg-yellow-600 hover:text-white hover:border-yellow-600 transition duration-300 transform hover:scale-105"
          >
            View Projects
          </a>
        </div>

        {/* Social Media Links */}
        <div className="flex justify-center space-x-8 mt-8">
          <div className="text-center">
            <a href="https://facebook.com/pappyoro" target="_blank" rel="noopener noreferrer" title="Pappy Oro" className="text-gray-300 hover:text-blue-400 transition duration-300 transform hover:scale-110 relative group block mb-2">
              <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-blue-600 rounded-full flex items-center justify-center mx-auto shadow-lg hover:shadow-xl">
                <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
              </div>
            </a>
            <p className="text-xs text-gray-300 font-medium">Pappy Oro</p>
          </div>
          
          <div className="text-center">
            <a href="https://t.me/danilixashegar" target="_blank" rel="noopener noreferrer" title="Dani Lixa Shegar" className="text-gray-300 hover:text-blue-400 transition duration-300 transform hover:scale-110 relative group block mb-2">
              <div className="w-12 h-12 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full flex items-center justify-center mx-auto shadow-lg hover:shadow-xl">
                <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/>
                </svg>
              </div>
            </a>
            <p className="text-xs text-gray-300 font-medium">Dani Lixa Shegar</p>
          </div>
          
          <div className="text-center">
            <a href="https://tiktok.com/@pappyfun" target="_blank" rel="noopener noreferrer" title="Pappy Fun" className="text-gray-300 hover:text-white transition duration-300 transform hover:scale-110 relative group block mb-2">
              <div className="w-12 h-12 bg-gradient-to-r from-gray-800 to-black rounded-full flex items-center justify-center mx-auto shadow-lg hover:shadow-xl">
                <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z"/>
                </svg>
              </div>
            </a>
            <p className="text-xs text-gray-300 font-medium">Pappy Fun</p>
          </div>
          
          <div className="text-center">
            <a href="https://wa.me/251952505402" target="_blank" rel="noopener noreferrer" title="Daniel Kabe" className="text-gray-300 hover:text-green-400 transition duration-300 transform hover:scale-110 relative group block mb-2">
              <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-green-600 rounded-full flex items-center justify-center mx-auto shadow-lg hover:shadow-xl">
                <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.488"/>
                </svg>
              </div>
            </a>
            <p className="text-xs text-gray-300 font-medium">Daniel Kabe</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
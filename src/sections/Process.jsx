import React from 'react';

const Process = () => {
  return (
    <section className="px-6 md:px-20 flex flex-col items-center justify-center bg-white overflow-hidden">
      <div className="w-full max-w-4xl mx-auto  relative">
        
        {/* Top Indicators / Dividers */}
        <div className="relative w-full h-12 mb-6">
          {/* Left Bracket (Black) */}
          <div className="absolute left-0 top-0 w-1/2 h-full border-b-[2px] border-l-[2px] border-black rounded-bl-2xl"></div>
          
          {/* Middle Divider (Blue) */}
          <div className="absolute left-1/2 bottom-0 h-full w-[2px] bg-blue-700 -translate-x-1/2"></div>
          
          {/* Right Bracket (Blue) */}
          <div className="absolute right-0 top-0 w-1/2 h-full border-b-[2px] border-r-[2px] border-blue-700 rounded-br-2xl"></div>
        </div>

        {/* The Gradient Bar */}
        <div className="relative w-full h-16 rounded-xl overflow-hidden shadow-lg border border-gray-100">
          <div className="absolute inset-0 bg-gradient-to-r from-blue-700 via-black to-blue-700"></div>
          {/* Subtle overlay to match the image's dark center */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(0,0,0,0.4)_0%,_transparent_70%)]"></div>
        </div>

        {/* Rocket Icon */}
        <div className="relative mt-20 flex justify-start pl-8 md:pl-20">
          <div className="relative h-[400px] text-[200px] select-none cursor-default">
            
            {/* Smoke Particles */}
            <div className="absolute -bottom-20 left-1/2 -translate-x-1/2 flex flex-col items-center">
              <div className="w-16 h-16 bg-gray-300/40 blur-xl rounded-full animate-smoke" style={{ animationDelay: '0s' }}></div>
              <div className="absolute top-4 w-20 h-20 bg-gray-400/30 blur-2xl rounded-full animate-smoke" style={{ animationDelay: '0.4s' }}></div>
              <div className="absolute top-8 w-24 h-24 bg-gray-200/20 blur-3xl rounded-full animate-smoke" style={{ animationDelay: '0.8s' }}></div>
            </div>

          
            
            {/* The Rocket with intense vibration */}
            <span className="inline-block animate-rocket-engine">
              🚀
            </span>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Process;

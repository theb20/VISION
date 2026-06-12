import React from 'react';
import { ChevronsDown } from 'lucide-react';

const Flow = () => {
  return (
    <section className="py-12 bg-white overflow-hidden">
      <div className="max-w-6xl mx-auto px-10">
        <div className="relative w-full flex flex-col items-center justify-center">
          <ChevronsDown 
            size={89} 
            className="text-blue-800 animate-bounce cursor-pointer hover:text-blue-600 transition-colors" 
          />
        </div>
      </div>
    </section>
  );
};

export default Flow;

import React from 'react';
import { ChevronsDown } from 'lucide-react';
import { useLottie } from "lottie-react";
import plusAnimation from "../assets/PLUS.json";
 
export const Hero = () => {
  const options = {
    animationData: plusAnimation,
    loop: true,
    autoplay: true,
  };

  const { View } = useLottie(options);

  return (
<section className="hero-gradient h-[800px] flex flex-col items-center justify-center relative overflow-hidden z-0 px-4 md:px-10 lg:px-20">          
    
          <div className="relative mx-auto grid max-w-6xl items-center gap-8 px-6 py-14 md:grid-cols-2 md:py-20">
            <div className="text-center md:text-left">
              <div className="text-white">
                  <p className="vp-fliptext text-xs font-semibold tracking-[0.18em]">
                    PRODUCTION AUDIOVISUELLE
                  </p>
                  <h1 className="mt-4 text-3xl sm:text-4xl md:text-6xl font-extrabold leading-tight">
                    <span className="vp-fliptext vp-fliptext-2 block">Donnons vie à vos projets</span>
                    <span className="vp-fliptext vp-fliptext-3 block">
                      avec <span className="text-indigo-500">VISION+</span>
                    </span>
                  </h1>
              </div>
            </div>
    
            <div className="relative">
              <div className="pointer-events-none absolute -inset-6 rounded-[2rem] bg-gradient-to-br " />
              <div className=" vp-reveal-2 relative overflow-hidden rounded-[2rem] ">
                
               
                <div className="flex justify-center items-center w-full max-w-[800px] lg:max-w-full mx-auto">
                  {View}
                </div>
              </div>
            </div>
          </div>

          <div className="test absolute bg-white flex items-center justify-center bottom-0 w-[100px] sm:w-[120px] rounded-t-[0.7rem] h-[40px] sm:h-[45px] left-1/2 md:left-1/6 -translate-x-1/2 z-50">

          <div className="relative z-50">
              <ChevronsDown size={30} className="sm:size-[45px] absolute z-50 -bottom-[22px] sm:-bottom-[32px] left-1/2 -translate-x-1/2  text-blue-900 transition-colors p-0 cursor-pointer animate-bounce transition-transform duration-900 " />
          </div>
          </div>
    </section>
  );
};

export default Hero;

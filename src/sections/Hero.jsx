import hero from '/favicon/favicon.svg'
import { ChevronsDown } from 'lucide-react';
const Hero = () => {
  return (
<section className="hero-gradient relative overflow-hidden z-0 px-30">          
    
          <div className="relative mx-auto grid max-w-6xl items-center gap-13 px-6 py-14 sm:px-1 md:grid-cols-2 md:py-20">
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
              <div className="animate-export vp-reveal-2 relative overflow-hidden rounded-[2rem] p-10  ">
                
                {/*
                <img
                  src={hero}
                  alt="Aperçu de projets Vision+"
                  className="vp-float   h-[320px] w-full object-cover sm:h-[360px] md:h-[420px]"
                  loading="lazy"
                />*/}
                <video src=""></video>
              </div>
            </div>
          </div>

          <div className="test absolute bg-white w-12 h-12 flex items-center justify-center bottom-0 w-[120px] rounded-t-[0.7rem] h-[45px] left-1/6 -translate-x-1/2 z-50">

          <div className="relative z-50">
              <ChevronsDown size={45} className="absolute z-50 -bottom-[32px] left-1/2 -translate-x-1/2  text-blue-900 transition-colors p-0 cursor-pointer animate-bounce transition-transform duration-900 " />
          </div>
          </div>
    </section>
  );
};

export { Hero }

export default Hero

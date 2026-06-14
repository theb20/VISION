const PortfolioHero = () => {
  return (
    <section className="relative overflow-hidden">
      <div className="mx-auto max-w-[1800px] flex items-center justify-center px-10">
        
        {/* Fusée */}
        <div className="flex-1 flex justify-center">
          <img
            src="/rq.png"
            alt="Rocket"
            className="w-[420px] xl:w-[500px] object-contain"
          />
        </div>

        {/* Texte */}
        <div className="flex-1">
          <h1
            className="
            font-['Anton']
            uppercase
            text-[#05052f]
            leading-[1.20]
            tracking-[-0.03em]
            text-[clamp(4rem,2vw,3rem)]
            "
          >
            AVANT DE DÉCOLLER,
            <br />
            DÉCOUVREZ NOS
            <br />
            DERNIÈRES RÉALISATIONS
          </h1>
        </div>
      </div>
    </section>
  );
};

export default PortfolioHero;
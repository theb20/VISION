const AboutOne = () => {
  return (
    <section className="w-full px-4 py-10 flex justify-center">
      <div className="w-full max-w-[1050px] rounded-[35px] p-[4px] bg-[linear-gradient(180deg,#020214_0%,#020214_10%,#2b2bf6_100%)]">
        <div
          className="
            rounded-[31px]
            bg-gradient-to-b
            from-[#f3f3f5]
            to-[#d9d9f6]
            text-center
            px-6
            md:px-16
            py-12
            md:py-20
          "
        >
          {/* TITRE */}
          <h2
            className="
              font-['Anton']
              uppercase
              leading-none
              tracking-[-0.03em]
              mb-14
              text-[clamp(3rem,4vw,7rem)]
            "
            style={{
              background:
                "linear-gradient(90deg,#020214 0%,#020214 45%,#2b2bf6 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            NOTRE MISSION
          </h2>

          {/* TEXTE PRINCIPAL */}
          <p
            className="
              font-['Anton']
              uppercase
              text-[#03031a]
              leading-[1.38]
              tracking-[-0.02em]
              mx-auto
              max-w-[1500px]
              text-[clamp(1.3rem,2vw,4rem)]
            "
          >
            AU-DELÀ DE LA CRÉATION DE BELLES IMAGES, NOTRE MISSION
            <br />
            EST DE PRODUIRE DES CONTENUS QUI SERVENT UN OBJECTIF
            <br />
            CONCRET : DÉVELOPPER VOTRE VISIBILITÉ, RENFORCER VOTRE
            <br />
            IMAGE DE MARQUE ET ENGAGER VOTRE AUDIENCE GRÂCE À UNE
            <br />
            COMMUNICATION VISUELLE FORTE ET COHÉRENTE
          </p>

          {/* TEXTE BAS */}
          <p
            className="
              mt-4
              md:mt-8
              font-['Anton']
              uppercase
              text-[#66666f]
              tracking-[-0.01em]
              text-[clamp(0.8rem,1.3vw,1.7rem)]
            "
          >
            CAR CHAQUE PROJET EST PENSÉ POUR TRANSFORMER UNE IDÉE EN IMPACT RÉEL
          </p>
        </div>
      </div>
    </section>
  );
};

export default AboutOne;
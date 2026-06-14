import {
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

export default function PartnersTestimonials() {
  const partners = [
    "/partners/logo1.png",
    "/partners/nike.png",
    "/partners/logo3.png",
    "/partners/logo4.png",
  ];

  const reviews = [
    {
      name: "Frédéric",
      date: "4 mai 2026",
      text: "Vision+ m'a accompagné efficacement dans la création de mon projet. L'équipe est réactive, professionnelle et à l'écoute.",
    },
    {
      name: "Marine Aud.",
      date: "11 avr. 2026",
      text: "Intuitif, professionnel et efficace. Le suivi est excellent et la communication très fluide.",
    },
  ];

  return (
    <section className="bg-[#ECECFF] py-20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4">

        {/* Ligne */}
        <div className="h-2 bg-gradient-to-r from-[#000044] to-[#263dff] rounded-full mb-14" />

        {/* PARTENAIRES */}
        <h2 className="text-center font-black uppercase text-5xl mb-10 bg-gradient-to-b from-[#08135e] to-[#3145ff] bg-clip-text text-transparent">
          Nos Partenaires
        </h2>

        <div className="w-96 h-[4px] bg-black mx-auto mb-16" />

        <div className="relative max-w-5xl mx-auto mb-36">
          {/* Ombre */}
          <div className="absolute inset-0 translate-x-[-20px] translate-y-[18px] bg-[#1a1217] rounded-[40px]" />

          {/* Carte */}
          <div className="relative bg-[#f7f7f7] border-2 border-black rounded-[40px] px-10 py-16">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-10 items-center">
              {partners.map((logo, index) => (
                <div
                  key={index}
                  className="flex justify-center items-center"
                >
                  <img
                    src={logo}
                    alt=""
                    className="h-20 object-contain"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* AVIS */}
        <div className="relative max-w-6xl mx-auto">

          {/* Bordure custom */}
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute left-0 top-8 w-60 border-t-4 border-[#1827ff]" />
            <div className="absolute right-0 top-8 w-60 border-t-4 border-[#1827ff]" />

            <div className="absolute left-0 top-8 bottom-0 border-l-4 border-[#1827ff] rounded-bl-3xl" />
            <div className="absolute right-0 top-8 bottom-0 border-r-4 border-[#1827ff] rounded-br-3xl" />

            <div className="absolute left-0 right-0 bottom-0 border-b-4 border-[#1827ff] rounded-b-3xl" />
          </div>

          <div className="relative z-10">

            <h2 className="text-center font-black uppercase text-5xl leading-tight mb-14 bg-gradient-to-b from-[#08135e] to-[#3145ff] bg-clip-text text-transparent">
              Ce que nos clients
              <br />
              pensent de nous
            </h2>

            <div className="flex items-center justify-center gap-8">

              {/* Fleche gauche */}
              <button className="w-20 h-20 rounded-full bg-[#0f2ad4] flex items-center justify-center shadow-xl">
                <ChevronLeft
                  size={40}
                  className="text-white"
                />
              </button>

              {/* Avis */}
              <div className="grid md:grid-cols-2 gap-8">

                {reviews.map((review, index) => (
                  <div
                    key={index}
                    className="bg-white rounded-[40px] p-6 w-[320px] min-h-[430px] shadow-md"
                  >
                    <div className="flex items-center gap-4 mb-4">
                      <div className="w-14 h-14 rounded-full bg-green-100 flex items-center justify-center text-xl font-bold">
                        {review.name[0]}
                      </div>

                      <div>
                        <h4 className="font-bold text-lg">
                          {review.name}
                        </h4>

                        <p className="text-gray-500">
                          {review.date}
                        </p>
                      </div>
                    </div>

                    <div className="text-green-600 text-xl mb-4">
                      ★★★★★
                    </div>

                    <p className="text-gray-700 leading-relaxed">
                      {review.text}
                    </p>
                  </div>
                ))}
              </div>

              {/* Fleche droite */}
              <button className="w-20 h-20 rounded-full bg-[#0f2ad4] flex items-center justify-center shadow-xl">
                <ChevronRight
                  size={40}
                  className="text-white"
                />
              </button>

            </div>

            {/* Bouton */}
            <div className="flex justify-center mt-16 pb-12">
              <button className="px-14 py-5 rounded-full bg-gradient-to-b from-[#263dff] to-black text-white font-black uppercase text-2xl shadow-xl">
                Je donne mon avis
              </button>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
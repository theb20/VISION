// ProcessTimeline.jsx

import {
  MessageSquareReply,
  Target,
  ClipboardEdit,
  Video,
  MonitorSmartphone,
  BadgeCheck,
  Upload,
} from "lucide-react";

export default function ProcessTimeline() {
  return (
    <section className="relative bg-[#ECECFF] py-16 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4">

        {/* Ligne + bouton */}
        <div className="relative mb-20">
          <div className="absolute left-0 right-0 top-1/2 h-1 bg-blue-900 rounded-full" />
          <div className="flex justify-center">
            <button className="relative z-10 px-10 py-4 rounded-full bg-gradient-to-b from-blue-600 to-black text-white font-black uppercase text-xl shadow-xl">
              Voir Plus
            </button>
          </div>
        </div>

        {/* Titre */}
        <div className="flex justify-center mb-24">
          <div className="bg-gradient-to-b from-blue-700 to-black border-2 border-blue-500 rounded-[35px] px-10 py-8 max-w-xl">
            <h2 className="text-white text-center font-black uppercase text-3xl leading-tight">
              Alors, concrètement...
              <br />
              Comment se déroule un
              <br />
              projet chez Vision+ ?
            </h2>
          </div>
        </div>

        {/* Timeline */}
        <div className="relative h-[2100px]">

          {/* SVG DES FLÈCHES */}
          <svg
            className="absolute inset-0 w-full h-full"
            viewBox="0 0 1200 2100"
            preserveAspectRatio="none"
          >
            <defs>
              <marker
                id="arrow"
                markerWidth="10"
                markerHeight="10"
                refX="5"
                refY="5"
                orient="auto"
              >
                <path d="M0,0 L10,5 L0,10 Z" fill="#1d24ff" />
              </marker>
            </defs>

            {/* Intro -> étape 1 */}
            <path
              d="M600 60 L600 150 Q600 200 520 200 L250 200 L250 280"
              stroke="#1d24ff"
              strokeWidth="4"
              fill="none"
              markerEnd="url(#arrow)"
            />

            {/* 1 -> 2 */}
            <path
              d="M250 380 L250 450 L900 450 L900 520"
              stroke="#1d24ff"
              strokeWidth="4"
              fill="none"
              markerEnd="url(#arrow)"
            />

            {/* 2 -> 3 */}
            <path
              d="M900 620 L900 700 L250 700 L250 770"
              stroke="#1d24ff"
              strokeWidth="4"
              fill="none"
              markerEnd="url(#arrow)"
            />

            {/* 3 -> 4 */}
            <path
              d="M250 870 L250 950 L900 950 L900 1020"
              stroke="#1d24ff"
              strokeWidth="4"
              fill="none"
              markerEnd="url(#arrow)"
            />

            {/* 4 -> 5 */}
            <path
              d="M900 1120 L900 1200 L250 1200 L250 1270"
              stroke="#1d24ff"
              strokeWidth="4"
              fill="none"
              markerEnd="url(#arrow)"
            />

            {/* 5 -> 6 */}
            <path
              d="M250 1370 L250 1450 L900 1450 L900 1520"
              stroke="#1d24ff"
              strokeWidth="4"
              fill="none"
              markerEnd="url(#arrow)"
            />

            {/* 6 -> 7 */}
            <path
              d="M900 1620 L900 1700 L600 1700 L600 1770"
              stroke="#1d24ff"
              strokeWidth="4"
              fill="none"
              markerEnd="url(#arrow)"
            />

            {/* 7 -> bloc final */}
            <path
              d="M600 1880 L600 1950"
              stroke="#1d24ff"
              strokeWidth="4"
              fill="none"
              markerEnd="url(#arrow)"
            />
          </svg>

          {/* ÉTAPE 1 */}
          <Step
            number="1"
            title="ECHANGES"
            icon={<MessageSquareReply size={32} />}
            className="absolute left-10 top-[220px]"
          />

          {/* ÉTAPE 2 */}
          <Step
            number="2"
            title="STRATÉGIE"
            icon={<Target size={32} />}
            className="absolute right-10 top-[470px]"
            reverse
          />

          {/* ÉTAPE 3 */}
          <Step
            number="3"
            title="PRÉ-PRODUCTION"
            icon={<ClipboardEdit size={32} />}
            className="absolute left-10 top-[720px]"
          />

          {/* ÉTAPE 4 */}
          <Step
            number="4"
            title="PRODUCTION"
            icon={<Video size={32} />}
            className="absolute right-10 top-[970px]"
            reverse
          />

          {/* ÉTAPE 5 */}
          <Step
            number="5"
            title="POST-PRODUCTION"
            icon={<MonitorSmartphone size={32} />}
            className="absolute left-10 top-[1220px]"
          />

          {/* ÉTAPE 6 */}
          <Step
            number="6"
            title="VALIDATION"
            icon={<BadgeCheck size={32} />}
            className="absolute right-10 top-[1470px]"
            reverse
          />

          {/* ÉTAPE 7 */}
          <div className="absolute left-1/2 -translate-x-1/2 top-[1730px]">
            <div className="flex flex-col items-center gap-3">
              <div className="w-24 h-24 border-2 border-black rounded-full flex items-center justify-center">
                <span className="text-5xl font-black">7</span>
              </div>

              <Upload size={34} className="text-blue-700" />

              <h3 className="font-black uppercase text-2xl">
                Livraison
              </h3>
            </div>
          </div>

          {/* Bloc final */}
          <div className="absolute left-1/2 -translate-x-1/2 top-[1900px] w-full max-w-4xl">
            <div className="bg-white border-2 border-blue-700 rounded-[30px] p-10 text-center">
              <h3 className="font-black uppercase text-3xl mb-5">
                Suivi et
                <br />
                Accompagnement
              </h3>

              <p className="font-bold text-lg">
                Parce qu'un projet ne s'arrête pas toujours à sa livraison,
                nous pouvons vous conseiller sur sa diffusion, son
                exploitation et vos futurs contenus.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Step({
  number,
  title,
  icon,
  className,
  reverse = false,
}) {
  return (
    <div className={className}>
      <div
        className={`flex items-center gap-5 ${
          reverse ? "flex-row-reverse" : ""
        }`}
      >
        <div className="w-24 h-24 border-2 border-black rounded-full flex items-center justify-center">
          <span className="text-5xl font-black">{number}</span>
        </div>

        <div className="flex flex-col items-center">
          <div className="text-blue-700">{icon}</div>

          <h3 className="font-black uppercase text-2xl text-center">
            {title}
          </h3>
        </div>
      </div>
    </div>
  );
}
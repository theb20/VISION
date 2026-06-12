import hero from '/favicon/favicon.svg'
import { FingerprintPattern, Camera, PenLine } from 'lucide-react';
const About = () => {
  const data = [
    {
      text: "bonne strategie",
      textone: "Nous créons des productions cinématographiques modernes capables de captiver, transmettre une émotion et laisser une empreinte durable.",
      img: '/1.png',
    },
    {
      text: "impactant",
      textone: "Nous créons des productions cinématographiques modernes capables de captiver, transmettre une émotion et laisser une empreinte durable.",
      img: '/2.png',
    },
    {
      text: "unique",
      textone: "Nous créons des productions cinématographiques modernes capables de captiver, transmettre une émotion et laisser une empreinte durable.",
      img: '/3.png',
    },
  ]
  
  return (
    <section className=" mt-20 flex flex-col items-center justify-between relative overflow-hidden z-0 pt-3 px-30">          
      <div className="text-black text-center flex flex-col items-center justify-center">
        <h2 className="text-6xl font-bold w-150 text-center text-blue-5e00 mb-4">Chaque marque possède une histoire.</h2>
        <p className="text-4xl font-bold">Chaque projet mérite une identité visuelle forte.</p>
        <p className="text-1xl font-bold mt-30 w-[56%] mx-auto">Nous créons des productions cinématographiques modernes capables de captiver, transmettre une émotion et laisser une empreinte durable.</p>
      </div>
      <div className="py-4 px-6">
 

    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
      {data.map((item, index) => (
        <div
          key={index}
          className="bg-white w-100 flex flex-col items-center justify-center  transition-all duration-300 "
        >
          <div className="w-18 h-18 rounded-2xl flex items-center justify-center mb-6">
            <img
              src={item.img}
              alt={item.text}
              className="w-full h-fullobject-contain"
            />
          </div>

          <h2 className="text-xl font-semibold text-gray-900 mb-3">
            {item.text}
          </h2>

          <p className="text-gray-500 text-center leading-relaxed">
            {item.textone}
          </p>

        </div>
      ))}
    </div>
  </div>

    </section>
  );
};

export { About }

export default About

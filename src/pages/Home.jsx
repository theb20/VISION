import Hero from '../sections/Hero';
import About from '../sections/About';
import Process from '../sections/Process';
import Flow from '../sections/Flow';
import AboutOne from '../sections/About1';
import Roquet from '../sections/Roquet';  
import Grille from '../sections/Grille';
import Stepper from '../sections/Step';
import Partenaire from '../sections/Partenaire';
import Contact from '../sections/Contact';



export default function Home() {

  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans overflow-x-hidden">
      {/* HERO */}
      <Hero />
      <About />
      <Process />
      <AboutOne />
      <Roquet />
      <Flow />
      <Grille />
      <Stepper />
      <Partenaire/>
      <Contact/>
    </div>
  );
}

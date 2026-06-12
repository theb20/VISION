import Hero from '../sections/Hero';
import About from '../sections/About';
import Process from '../sections/Process';
import Flow from '../sections/Flow';

export default function Home() {


  return (
    <div className="min-h-screen bg-white text-white font-sans overflow-x-hidden">
      {/* HERO */}
      <Hero />
      <About />
      <Process />
      <Flow />
    </div>
  );
}

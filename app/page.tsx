import Header from '@/components/Header';
import Hero from '@/components/sections/Hero';
import Projects from '@/components/sections/Projects';
import Services from '@/components/sections/Services';
import Journey from '@/components/sections/Journey';
import Contact from '@/components/sections/Contact';
import Footer from '@/components/Footer';
import Tape from '@/components/ui/Tape';

const tapeItems = ['Sites web', 'Plateformes SaaS', 'Paiements Mobile Money', 'APIs et temps réel', 'SEO technique'];

export default function Home() {
  return (
    <>
      <Header />
      <main className="flex flex-col min-h-screen overflow-x-clip">
        <Hero />
        <Projects />
        <div className="relative z-20 -my-7">
          <Tape items={tapeItems} reverse className="-rotate-[1.5deg] scale-x-105" />
        </div>
        <Services />
        <Journey />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

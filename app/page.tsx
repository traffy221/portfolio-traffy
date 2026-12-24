import Header from '@/components/Header';
import Footer from '@/components/Footer';
import SceneBackdrop from '@/components/scene/SceneBackdrop';
import Contact from '@/components/sections/Contact';
import Hero from '@/components/sections/Hero';
import Journey from '@/components/sections/Journey';
import Projects from '@/components/sections/Projects';
import Services from '@/components/sections/Services';

export default function Home() {
  return (
    <>
      <Header />
      <main className="relative">
        <SceneBackdrop />
        <Hero />
        <Projects />
        <Services />
        <Journey />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

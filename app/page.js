import Header from '@/components/Header';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Retreats from '@/components/Retreats';
import Tours from '@/components/Tours';
import Experiences from '@/components/Experiences';
import Team from '@/components/Team';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import Overlays from '@/components/Overlays';

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Retreats />
        <Tours />
        <Experiences />
        <Team />
        <Contact />
      </main>
      <Footer />
      <Overlays />
    </>
  );
}

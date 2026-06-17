import Nav from '@/components/Nav';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Philosophy from '@/components/Philosophy';
import Domains from '@/components/Domains';
import Stack from '@/components/Stack';
import Process from '@/components/Process';
import Principles from '@/components/Principles';
import SelectedWork from '@/components/SelectedWork';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <hr className="divider" />
        <About />
        <hr className="divider" />
        <Philosophy />
        <hr className="divider" />
        <Domains />
        <hr className="divider" />
        <Stack />
        <hr className="divider" />
        <Process />
        <hr className="divider" />
        <Principles />
        <hr className="divider" />
        <SelectedWork />
        <hr className="divider" />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

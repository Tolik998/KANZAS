import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Featured from './components/Featured';
import FireBanner from './components/FireBanner';
import Menu from './components/Menu';
import Gallery from './components/Gallery';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <About />
      <Featured />
      <FireBanner />
      <Menu />
      <Gallery />
      <Contact />
      <Footer />
    </>
  );
}

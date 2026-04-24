import Navbar from './components/layout/Navbar';
import Hero from './components/home/Hero';
import Stats from './components/home/Stats';
import About from './components/home/About';
import Services from './components/home/Services';
import SocialProof from './components/home/SocialProof';
import FAQ from './components/home/FAQ';
import Credentials from './components/home/Credentials';
import Footer from './components/layout/Footer';

export default function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <Hero />
        <Stats />
        <About />
        <Services />
        <SocialProof />
        <FAQ />
        <Credentials />
      </main>
      <Footer />
    </div>
  );
}

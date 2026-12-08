import { useEffect } from 'react';
import { Navigation } from './layout/Navigation';
import { Footer } from './layout/Footer';
import { Hero } from './sections/Hero';
import { ScrollKineticMarquee } from './components/motion/ParallaxPrimitives';
import { About } from './sections/About';
import { Experience } from './sections/Experience';
import { Skills } from './sections/Skills';
import { Projects } from './sections/Projects';
import { AIEngineering } from './sections/AIEngineering';
import { FrontendExpertise } from './sections/FrontendExpertise';
import { FullStackArchitecture } from './sections/FullStackArchitecture';
import { Services } from './sections/Services';
import { Testimonials } from './sections/Testimonials';
import { Contact } from './sections/Contact';

function LoadingScreen() {
  return (
    <div className="fixed inset-0 z-[9999] bg-canvas flex items-center justify-center transition-opacity duration-500">
      <div className="text-center">
        <div className="text-5xl font-bold text-gradient-gold mb-4 font-display tracking-tight">
          <span>{'<'}</span>MS<span>{'/>'}</span>
        </div>
        <div className="flex gap-1.5 justify-center">
          {[0, 1, 2].map(i => (
            <div
              key={i}
              className="w-2 h-2 rounded-full bg-tuscan animate-bounce"
              style={{ animationDelay: `${i * 0.15}s` }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default function App() {
  useEffect(() => {
    const timer = setTimeout(() => {
      const loader = document.getElementById('loading-screen');
      if (loader) {
        loader.style.opacity = '0';
        loader.style.pointerEvents = 'none';
        setTimeout(() => loader.remove(), 450);
      }
    }, 650);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="bg-canvas text-ink min-h-screen transition-colors duration-300">
      <div id="loading-screen">
        <LoadingScreen />
      </div>
      <Navigation />
      <main>
        <Hero />
        <ScrollKineticMarquee />
        <About />
        <Experience />
        <Skills />
        <Projects />
        <AIEngineering />
        <FrontendExpertise />
        <FullStackArchitecture />
        <Services />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

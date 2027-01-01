import { useState, lazy, Suspense } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Services from './components/Services';
import Projects from './components/Projects';
// Experience hidden for now — re-enable by uncommenting the Timeline import/render and the Experience links in Header.tsx and Footer.tsx
// import Timeline from './components/Timeline';
import Contact from './components/Contact';
import Footer from './components/Footer';
const ResumeModal = lazy(() => import('./components/ResumeModal'));

export default function App() {
  const [isResumeOpen, setIsResumeOpen] = useState(false);

  const handleOpenContact = () => {
    const contactSection = document.querySelector('#contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleOpenResume = () => {
    setIsResumeOpen(true);
  };

  const handleCloseResume = () => {
    setIsResumeOpen(false);
  };

  return (
    <div id="portfolio-app-root" className="relative min-h-screen bg-bg-primary text-text-white antialiased">
      <Header onOpenContact={handleOpenContact} onOpenResume={handleOpenResume} />
      <main className="relative z-10 w-full">
        <Hero onOpenContact={handleOpenContact} onOpenResume={handleOpenResume} />
        <About />
        <Skills />
        <Services onOpenContact={handleOpenContact} />
        <Projects />
        {/* Experience hidden for now — <Timeline /> */}
        <Contact />
      </main>
      <Footer />
      {isResumeOpen && (
        <Suspense fallback={null}>
          <ResumeModal isOpen={isResumeOpen} onClose={handleCloseResume} />
        </Suspense>
      )}
    </div>
  );
}

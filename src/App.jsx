import { useEffect } from 'react';
import Lenis from 'lenis';

import Navbar from './components/Navbar';
import Footer from './components/Footer';
import FrameSequence from './components/FrameSequence';

import HeroSection from './sections/HeroSection';
import StorySection from './sections/StorySection';
import FeaturesSection from './sections/FeaturesSection';
import CTASection from './sections/CTASection';

function App() {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 2,
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  return (
    <div className="bg-brand-bg text-brand-primary selection:bg-brand-accent selection:text-brand-bg">
      <Navbar />
      
      {/* Background Frame Sequence */}
      <FrameSequence />
      
      {/* Scrollable Content */}
      <main className="relative z-10 w-full">
        <HeroSection />
        <StorySection />
        <FeaturesSection />
        <CTASection />
      </main>
      
      <Footer />
    </div>
  );
}

export default App;

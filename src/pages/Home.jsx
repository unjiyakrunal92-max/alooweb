import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import '../styles/LandingTheme.css';
import Hero from '../components/Hero';
import ServerStats from '../components/ServerStats';
import OnlineTicker from '../components/OnlineTicker';
import Features from '../components/Features';
import ServerOverview from '../components/ServerOverview';
import Gallery from '../components/Gallery';
import HowToJoin from '../components/HowToJoin';
import { FAQ } from '../components/FAQ';
import Community from '../components/Community';
import Footer from '../components/Footer';

const Home = () => {
  const homeRef = useRef(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    const ctx = gsap.context(() => {
      const heroTl = gsap.timeline({
        defaults: { ease: 'power3.out', force3D: true },
      });

      heroTl
        .from('.hero-status-line', {
          y: 10,
          opacity: 0,
          duration: 0.32,
          clearProps: 'transform,opacity',
        })
        .from(
          ['.hero-title', '.hero-subtitle', '.hero-connect-panel', '.hero-actions'],
          {
            y: 14,
            opacity: 0,
            duration: 0.38,
            stagger: 0.055,
            clearProps: 'transform,opacity',
          },
          '-=0.18',
        )
        .from(
          '.hero-telemetry-card',
          {
            y: 16,
            opacity: 0,
            duration: 0.42,
            clearProps: 'transform,opacity',
          },
          '-=0.3',
        );
    }, homeRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={homeRef} className="landing-root">
      <Hero />
      <ServerStats />
      <OnlineTicker />
      <ServerOverview />
      <Features />
      <Gallery />
      <HowToJoin />
      <FAQ />
      <Community />
      <Footer />
    </div>
  );
};

export default Home;

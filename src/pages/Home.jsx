import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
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

gsap.registerPlugin(ScrollTrigger);

const Home = () => {
  const homeRef = useRef(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    const ctx = gsap.context(() => {
      const heroTl = gsap.timeline({
        defaults: { ease: 'power3.out', force3D: true },
      });

      heroTl
        .from('.hero-season-badge', {
          y: 12,
          opacity: 0,
          duration: 0.35,
          clearProps: 'transform,opacity',
        })
        .from(
          ['.hero-title', '.hero-subtitle', '.hero-connect-panel', '.hero-cta-row'],
          {
            y: 16,
            opacity: 0,
            duration: 0.42,
            stagger: 0.06,
            clearProps: 'transform,opacity',
          },
          '-=0.2',
        )
        .from(
          '.hero-visual',
          {
            y: 20,
            scale: 0.97,
            opacity: 0,
            duration: 0.48,
            clearProps: 'transform,opacity',
          },
          '-=0.35',
        );

      gsap.to('.hero-telemetry-card', {
        y: -5,
        duration: 2.9,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        force3D: true,
      });

      const scrollSections = [
        '.stats-grid .stat-card',
        '.overview-specs-grid .overview-card',
        '.features-grid .ui-card',
        '.join-steps-grid .ui-card',
        '.rules-grid .ui-card',
      ];

      scrollSections.forEach((selector) => {
        const els = gsap.utils.toArray(selector);
        if (!els.length) return;
        gsap.from(els, {
          y: 20,
          duration: 0.42,
          stagger: 0.05,
          ease: 'power2.out',
          force3D: true,
          immediateRender: false,
          clearProps: 'transform',
          scrollTrigger: {
            trigger: els[0].parentElement || els[0],
            start: 'top 96%',
            once: true,
          },
        });
      });

      ScrollTrigger.refresh();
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

import { useState, useEffect, useRef, useCallback } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { gsap } from 'gsap';
import { MdClose, MdCardGiftcard, MdArrowForward, MdBolt } from 'react-icons/md';
import { HOSTING_ASSETS, PRIMENODES_LINKS } from '../data/hostingData';
import '../styles/HostingPopup.css';

const AUTO_CLOSE_SEC = 5;
const skipPopup = path =>
  ['/', '/vote', '/store', '/ranks', '/donators', '/maps', '/rules', '/contact'].includes(path.replace(/\/$/, '') || '/') ||
  path.startsWith('/hosting');

const HostingPopup = () => {
  const [visible, setVisible] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(AUTO_CLOSE_SEC);

  const navigate = useNavigate();
  const location = useLocation();
  const wrapRef = useRef(null);
  const cardRef = useRef(null);
  const progressRef = useRef(null);
  const countdownTweenRef = useRef(null);
  const isClosingRef = useRef(false);

  const closePopup = useCallback(() => {
    if (isClosingRef.current) return;
    isClosingRef.current = true;

    if (countdownTweenRef.current) {
      countdownTweenRef.current.kill();
    }

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion || !wrapRef.current || !cardRef.current) {
      setVisible(false);
      return;
    }

    const tl = gsap.timeline({
      onComplete: () => setVisible(false),
    });

    tl.to(cardRef.current, {
      y: 12,
      scale: 0.95,
      opacity: 0,
      duration: 0.22,
      ease: 'power2.in',
      force3D: true,
    }).to(
      wrapRef.current,
      {
        opacity: 0,
        duration: 0.18,
        ease: 'power2.out',
      },
      '-=0.12',
    );
  }, []);

  useEffect(() => {
    if (skipPopup(window.location.pathname)) {
      return undefined;
    }

    const entranceTimer = setTimeout(() => {
      if (skipPopup(window.location.pathname)) return;
      isClosingRef.current = false;
      setSecondsLeft(AUTO_CLOSE_SEC);
      setVisible(true);
    }, 550);

    return () => clearTimeout(entranceTimer);
  }, []);

  useEffect(() => {
    if (!visible) return undefined;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const ctx = gsap.context(() => {
      if (!reduceMotion && wrapRef.current && cardRef.current) {
        gsap.fromTo(
          wrapRef.current,
          { opacity: 0 },
          { opacity: 1, duration: 0.24, ease: 'power2.out' },
        );
        gsap.fromTo(
          cardRef.current,
          { y: 20, scale: 0.94, opacity: 0 },
          {
            y: 0,
            scale: 1,
            opacity: 1,
            duration: 0.38,
            ease: 'power3.out',
            force3D: true,
            clearProps: 'transform',
          },
        );
      }

      if (progressRef.current) {
        countdownTweenRef.current = gsap.fromTo(
          progressRef.current,
          { scaleX: 1 },
          {
            scaleX: 0,
            duration: AUTO_CLOSE_SEC,
            ease: 'none',
            force3D: true,
            onUpdate: () => {
              if (!countdownTweenRef.current) return;
              const remaining = Math.max(
                1,
                Math.ceil(AUTO_CLOSE_SEC * (1 - countdownTweenRef.current.progress())),
              );
              setSecondsLeft(remaining);
            },
            onComplete: closePopup,
          },
        );
      }
    }, wrapRef);

    return () => {
      ctx.revert();
    };
  }, [visible, closePopup]);

  useEffect(() => {
    if (visible && skipPopup(location.pathname)) {
      closePopup();
    }
  }, [location.pathname, visible, closePopup]);

  const handleMouseEnter = () => {
    if (countdownTweenRef.current) {
      countdownTweenRef.current.pause();
    }
  };

  const handleMouseLeave = () => {
    if (countdownTweenRef.current) {
      countdownTweenRef.current.play();
    }
  };

  const handleCardClick = (e) => {
    e.stopPropagation();
    if (countdownTweenRef.current) {
      countdownTweenRef.current.kill();
    }
    setVisible(false);
    navigate('/hosting');
  };

  const handleCloseClick = (e) => {
    e.stopPropagation();
    closePopup();
  };

  if (!visible) return null;

  return (
    <aside
      ref={wrapRef}
      className="ht-popup-wrap"
      onClick={handleCloseClick}
      aria-label="PrimeNodes Hosting Reward Notification"
    >
      <div
        ref={cardRef}
        className="ht-popup-card"
        role="button"
        tabIndex={0}
        onClick={handleCardClick}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            handleCardClick(e);
          }
        }}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
      >
        <div className="ht-popup-beam" aria-hidden="true" />

        <button
          type="button"
          className="ht-popup-close"
          onClick={handleCloseClick}
          aria-label="Close popup"
          title="Close"
        >
          <MdClose />
        </button>

        <div className="ht-popup-top">
          <div className="ht-popup-brand">
            <img src={HOSTING_ASSETS.logoSvg} alt="PrimeNodes" />
            <span>
              Prime<strong>Nodes</strong>
            </span>
          </div>
          <span className="ht-popup-partner-pill">
            <MdBolt /> From ₹20/GB
          </span>
          <span className="ht-popup-timer-tag">{secondsLeft}s</span>
        </div>

        <h4 className="ht-popup-title">Join PrimeNode &amp; Claim Free Crate Keys</h4>

        <div className="ht-popup-reward">
          <MdCardGiftcard className="ht-popup-reward-ic" />
          <span>
            Get <strong>1 Spawner Key &amp; 1 Rare Key</strong> in AlooSMP!
          </span>
        </div>

        <div className="ht-popup-footer">
          <span className="ht-popup-code">Code: {PRIMENODES_LINKS.promoCode}</span>
          <span className="ht-popup-cta">
            View Hosting <MdArrowForward className="ht-popup-arrow" />
          </span>
        </div>

        <div className="ht-popup-progress-track">
          <div ref={progressRef} className="ht-popup-progress-fill" />
        </div>
      </div>
    </aside>
  );
};

export default HostingPopup;

import React, { useState, useEffect, useRef } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { MdClose, MdCardGiftcard, MdArrowForward } from 'react-icons/md';
import { HOSTING_ASSETS, PRIMENODES_LINKS } from '../data/hostingData';
import '../styles/HostingPopup.css';

const AUTO_CLOSE_MS = 5000;

const HostingPopup = () => {
  const [visible, setVisible] = useState(false);
  const [closing, setClosing] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(5);

  const navigate = useNavigate();
  const location = useLocation();
  const closeTimerRef = useRef(null);
  const tickIntervalRef = useRef(null);
  const remainingRef = useRef(AUTO_CLOSE_MS);
  const startedAtRef = useRef(null);

  const clearTimers = () => {
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    if (tickIntervalRef.current) clearInterval(tickIntervalRef.current);
  };

  const closePopup = () => {
    clearTimers();
    setClosing(true);
    setTimeout(() => {
      setVisible(false);
    }, 280);
  };

  const startCountdown = (ms) => {
    clearTimers();
    startedAtRef.current = Date.now();
    closeTimerRef.current = setTimeout(() => {
      closePopup();
    }, ms);

    tickIntervalRef.current = setInterval(() => {
      const elapsed = Date.now() - (startedAtRef.current || Date.now());
      const leftMs = Math.max(0, ms - elapsed);
      setSecondsLeft(Math.max(1, Math.ceil(leftMs / 1000)));
    }, 200);
  };

  useEffect(() => {
    // Skip if website opened directly on /hosting
    if (window.location.pathname.startsWith('/hosting')) {
      return undefined;
    }

    const entranceTimer = setTimeout(() => {
      remainingRef.current = AUTO_CLOSE_MS;
      setVisible(true);
      setSecondsLeft(5);
      startCountdown(AUTO_CLOSE_MS);
    }, 450);

    return () => {
      clearTimeout(entranceTimer);
      clearTimers();
    };
  }, []);

  // Auto-hide if user navigates into /hosting while popup is open
  useEffect(() => {
    if (visible && location.pathname.startsWith('/hosting')) {
      closePopup();
    }
  }, [location.pathname, visible]);

  const handleMouseEnter = () => {
    setIsPaused(true);
    const elapsed = Date.now() - (startedAtRef.current || Date.now());
    remainingRef.current = Math.max(800, remainingRef.current - elapsed);
    clearTimers();
  };

  const handleMouseLeave = () => {
    setIsPaused(false);
    startCountdown(remainingRef.current);
  };

  const handleCardClick = (e) => {
    e.stopPropagation();
    clearTimers();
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
      className={`ht-popup-wrap ${closing ? 'closing' : ''}`}
      onClick={handleCloseClick}
      aria-label="PrimeNodes Hosting Reward Notification"
    >
      <div
        className="ht-popup-card"
        role="button"
        tabIndex={0}
        onClick={handleCardClick}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            handleCardClick();
          }
        }}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
      >
        {/* Top Close Option */}
        <button
          type="button"
          className="ht-popup-close"
          onClick={handleCloseClick}
          aria-label="Close popup"
          title="Close"
        >
          <MdClose />
        </button>

        {/* PrimeNodes Theme Header */}
        <div className="ht-popup-top">
          <div className="ht-popup-brand">
            <img src={HOSTING_ASSETS.logoSvg} alt="PrimeNodes" />
            <span>
              Prime<strong>Nodes</strong>
            </span>
          </div>
          <span className="ht-popup-timer-tag">{secondsLeft}s</span>
        </div>

        {/* Interactive Body */}
        <h4 className="ht-popup-title">Join PrimeNode &amp; Claim Rewards</h4>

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

        {/* 5-Second Auto-Close Progress Track */}
        <div className="ht-popup-progress-track">
          <div
            className="ht-popup-progress-fill"
            style={{ animationPlayState: isPaused ? 'paused' : 'running' }}
          />
        </div>
      </div>
    </aside>
  );
};

export default HostingPopup;

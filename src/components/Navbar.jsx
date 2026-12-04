import React, { useState, useEffect, useCallback, useRef } from 'react';
import { NavLink, Link, useNavigate, useLocation } from 'react-router-dom';
import '../styles/Navbar.css';
import {
  MdHome,
  MdDiamond,
  MdLeaderboard,
  MdHowToVote,
  MdRule,
  MdEmail,
  MdStorefront,
  MdMenu,
  MdClose,
  MdGroups,
  MdContentCopy,
  MdCheckCircle,
  MdWorkspacePremium,
  MdOpenInNew,
  MdLocalFireDepartment,
  MdDns,
  MdCardGiftcard,
} from 'react-icons/md';
import { fetchPlayers } from '../utils/api';
import LOGO from '../assets/potato.svg';

const NAV_LINKS = [
  { id: 'home',        label: 'Home',        icon: <MdHome />,             path: '/',            special: null   },
  { id: '2b2t',        label: '2b2t India',  icon: <MdLocalFireDepartment />, path: '/2b2t-india', special: 'anarchy' },
  { id: 'ranks',       label: 'Ranks',       icon: <MdDiamond />,             path: '/store',      special: 'store'   },
  { id: 'leaderboard', label: 'Leaderboard', icon: <MdLeaderboard />,         path: '/leaderboard', special: null     },
  { id: 'vote',        label: 'Vote',        icon: <MdHowToVote />,        path: '/vote',        special: 'vote' },
  { id: 'donators',    label: 'Donators',    icon: <MdWorkspacePremium />, path: '/donators',     special: null   },
  { id: 'hosting',     label: 'Hosting',     icon: <MdDns />,              path: '/hosting',      special: 'hosting' },
  { id: 'rules',       label: 'Rules',       icon: <MdRule />,             path: '/rules',       special: null   },
  { id: 'contact',     label: 'Contact',     icon: <MdEmail />,            path: '/contact',     special: null   },
];

const SERVER_IP = 'play.aloosmp.fun';

// ══════════════════════════════════════════════════════════════════
// 📢 TOP ANNOUNCEMENT BAR CONFIGURATION
// Edit text, link, or set enabled: false to hide
// ══════════════════════════════════════════════════════════════════
export const TOP_BAR = {
  enabled: true, // Set to true to show an active announcement or partner collab
  badge: 'PRIMENODE',
  offerText: '10% Discount First Month',
  rewardPrefix: 'Join Discord:',
  rewardHighlight: '1 Spawner Key & 1 Rare Key',
  rewardSuffix: 'in AlooSMP',
  promoCode: 'ALOO10',
  endsAt: '2027-03-06T16:21:33+05:30',
  buttonText: 'Join Discord',
  link: 'https://discord.gg/SDu89h9Sut',
};

function getTimeRemaining(endsAt) {
  const diff = Math.max(0, new Date(endsAt).getTime() - Date.now());
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);
  return { days, hours, minutes, seconds };
}

// ══════════════════════════════════════════════════════════════════
// 📌 NAVBAR & TOP BAR SCROLL BEHAVIOR
// Set to true  -> Top Bar & Navbar stay permanently stuck at the top on scroll
// Set to false -> Top Bar & Navbar hide when scrolling down, reappear on scroll up
// ══════════════════════════════════════════════════════════════════
export const STAY_STUCK_ON_SCROLL = true;

const Navbar = () => {
  const [drawerOpen, setDrawer] = useState(false);
  const [onlineCount, setOnlineCount] = useState(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [navVisible, setNavVisible] = useState(true);
  const [scrolled, setScrolled] = useState(false);
  const [copied, setCopied] = useState(false);
  const [promoCopied, setPromoCopied] = useState(false);
  const [timeLeft, setTimeLeft] = useState(() => getTimeRemaining(TOP_BAR.endsAt));
  const [drawerAnimating, setDrawerAnimating] = useState(false);
  const lastScrollY = useRef(0);
  const scrollThreshold = useRef(0);
  const navigate = useNavigate();
  const location = useLocation();

  // Fetch live online count
  useEffect(() => {
    fetchPlayers(200)
      .then(players => {
        const online = players.filter(p => p.is_online).length;
        setOnlineCount(online);
      })
      .catch(() => setOnlineCount(null));
  }, []);

  // Scroll handler
  const handleScroll = useCallback(() => {
    const currentY = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    
    // Progress bar
    setScrollProgress(docHeight > 0 ? (currentY / docHeight) * 100 : 0);
    
    // Scrolled state (for glassmorphism)
    setScrolled(currentY > 20);
    
    if (STAY_STUCK_ON_SCROLL) {
      // Stay permanently stuck at top on scroll
      setNavVisible(true);
    } else {
      // Smart show/hide: only hide after scrolling 80px down, show immediately on scroll up
      const delta = currentY - lastScrollY.current;
      if (delta > 0) {
        // Scrolling down
        scrollThreshold.current += delta;
        if (scrollThreshold.current > 80 && currentY > 120) {
          setNavVisible(false);
        }
      } else {
        // Scrolling up
        scrollThreshold.current = 0;
        setNavVisible(true);
      }
    }
    
    lastScrollY.current = currentY;
  }, []);

  useEffect(() => {
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [handleScroll]);

  // Close drawer on route change
  useEffect(() => {
    setDrawer(false);
  }, [location]);

  // Close drawer on ESC
  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') setDrawer(false); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  // Lock body scroll when drawer is open
  useEffect(() => {
    document.body.style.overflow = drawerOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [drawerOpen]);

  // Live countdown timer for top promo bar
  useEffect(() => {
    if (!TOP_BAR.enabled) return undefined;
    const timer = setInterval(() => {
      setTimeLeft(getTimeRemaining(TOP_BAR.endsAt));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Copy IP
  const handleCopy = useCallback(() => {
    navigator.clipboard.writeText(SERVER_IP);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  }, []);

  // Copy Top Bar Promo Code
  const handleCopyPromo = useCallback(() => {
    navigator.clipboard.writeText(TOP_BAR.promoCode);
    setPromoCopied(true);
    setTimeout(() => setPromoCopied(false), 2200);
  }, []);

  // Drawer open with animation
  const openDrawer = () => {
    setDrawerAnimating(true);
    setDrawer(true);
    // Reset animation state after links animate in
    setTimeout(() => setDrawerAnimating(false), 600);
  };

  const getLinkClass = (isActive, special) => {
    let cls = 'nav-btn';
    if (isActive) cls += ' nav-active';
    if (special === 'vote') cls += ' nav-vote';
    if (special === 'anarchy') cls += ' nav-anarchy';
    if (special === 'store') cls += ' nav-store';
    if (special === 'hosting') cls += ' nav-hosting';
    return cls;
  };

  const getDrawerClass = (isActive, special) => {
    let cls = 'drawer-btn';
    if (isActive) cls += ' nav-active';
    if (special === 'vote') cls += ' nav-vote';
    if (special === 'anarchy') cls += ' nav-anarchy';
    if (special === 'store') cls += ' nav-store';
    if (special === 'hosting') cls += ' nav-hosting';
    return cls;
  };

  return (
    <>
      {/* ════════ NAVBAR ════════ */}
      <div className={`navbar-outer ${scrolled ? 'navbar-scrolled' : ''} ${navVisible ? '' : 'navbar-hidden'}`}>
        {/* Top Announcement Bar */}
        {TOP_BAR.enabled && (
          <div className="nav-announcement-bar" role="region" aria-label="PrimeNode Hosting Promotion">
            <div className="nab-inner">
              <a
                href={TOP_BAR.link}
                target="_blank"
                rel="noopener noreferrer"
                className="nab-left-link"
                title="PrimeNode Game Hosting — Join Discord for 1 Spawner Key & 1 Rare Key in AlooSMP"
              >
                <span className="nab-badge">{TOP_BAR.badge}</span>
                <span className="nab-offer-text">{TOP_BAR.offerText}</span>
                <span className="nab-reward-text">
                  <MdCardGiftcard />
                  <span>
                    {TOP_BAR.rewardPrefix}{' '}
                    <strong>{TOP_BAR.rewardHighlight}</strong>{' '}
                    {TOP_BAR.rewardSuffix}
                  </span>
                </span>
              </a>

              <a
                href={TOP_BAR.link}
                target="_blank"
                rel="noopener noreferrer"
                className="nab-countdown"
                title="Limited Time Offer — Join PrimeNode Discord"
              >
                <span className="nab-cd-unit">
                  <span className="nab-cd-num">{timeLeft.days}</span>
                  <span className="nab-cd-label">
                    {timeLeft.days === 1 ? 'Day' : 'Days'} Left
                  </span>
                </span>
              </a>

              <div className="nab-right-actions">
                <button
                  type="button"
                  className={`nab-code-btn ${promoCopied ? 'copied' : ''}`}
                  onClick={handleCopyPromo}
                  title={`Click to copy promo code ${TOP_BAR.promoCode}`}
                >
                  {promoCopied ? (
                    <>
                      <MdCheckCircle /> COPIED!
                    </>
                  ) : (
                    TOP_BAR.promoCode
                  )}
                </button>
                <a
                  href={TOP_BAR.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="nab-btn"
                >
                  {TOP_BAR.buttonText} <MdOpenInNew className="nab-arrow" />
                </a>
              </div>
            </div>
          </div>
        )}

        {/* Scroll Progress Bar */}
        <div className="navbar-progress" style={{ width: `${scrollProgress}%` }} />
        
        <div className="navbar-inner">
          {/* Logo */}
          <div className="navbar-logo" onClick={() => navigate('/')}>
            <div className="navbar-logo-img">
              <img src={LOGO} alt="AlooSMP" />
            </div>
            <div className="navbar-logo-text">
              <span className="navbar-logo-name">
                Aloo<span>SMP</span>
              </span>
              <span className="navbar-logo-tag">Season 5 • Live</span>
            </div>
          </div>

          {/* Center links */}
          <div className="navbar-links">
            {NAV_LINKS.map(({ id, label, icon, path, special }) => (
              <NavLink
                key={id}
                to={path}
                end={path === '/'}
                className={({ isActive }) => getLinkClass(isActive, special)}
              >
                {icon}
                <span className="nav-label">{label}</span>
              </NavLink>
            ))}
          </div>

          {/* Right actions */}
          <div className="navbar-actions">
            {/* Copy IP with Online Players stacked cleanly below IP */}
            <div className="navbar-ip-stack">
              <button
                className={`navbar-copy-btn ${copied ? 'copied' : ''}`}
                onClick={handleCopy}
                title="Copy server IP"
              >
                {copied ? <MdCheckCircle /> : <MdContentCopy />}
                <span className="nav-label">{copied ? 'Copied!' : SERVER_IP}</span>
              </button>

              {onlineCount !== null && (
                <div className="navbar-online-sub">
                  <span className="navbar-online-dot" />
                  <span>{onlineCount} online</span>
                </div>
              )}
            </div>

            {/* Store button */}
            <Link
              to="/store"
              className="nav-btn-store"
            >
              <MdStorefront />
              <span className="nav-label">Store</span>
            </Link>

            {/* Hamburger — mobile only */}
            <button
              className={`navbar-hamburger ${drawerOpen ? 'active' : ''}`}
              onClick={() => drawerOpen ? setDrawer(false) : openDrawer()}
              aria-label={drawerOpen ? 'Close menu' : 'Open menu'}
            >
              <span className="hamburger-line" />
              <span className="hamburger-line" />
              <span className="hamburger-line" />
            </button>
          </div>
        </div>
      </div>

      {/* ════════ COPY TOAST ════════ */}
      <div className={`copy-toast ${copied ? 'show' : ''}`}>
        <MdCheckCircle />
        IP Copied to clipboard!
      </div>

      {/* ════════ MOBILE DRAWER ════════ */}
      <div
        className={`mobile-drawer ${drawerOpen ? 'open' : ''}`}
        aria-hidden={!drawerOpen}
      >
        <div className="drawer-overlay" onClick={() => setDrawer(false)} />

        <div className="drawer-panel">
          {/* Decorative gradient orbs */}
          <div className="drawer-orb drawer-orb-1" />
          <div className="drawer-orb drawer-orb-2" />

          {/* Drawer header */}
          <div className="drawer-header">
            <div className="drawer-logo-row">
              <div className="drawer-logo">
                <img src={LOGO} alt="AlooSMP" />
              </div>
              <span className="drawer-logo-name">
                Aloo<span>SMP</span>
              </span>
            </div>
            <button
              className="drawer-close"
              onClick={() => setDrawer(false)}
              aria-label="Close menu"
            >
              <MdClose />
            </button>
          </div>

          {/* Nav links */}
          <nav className="drawer-nav">
            <span className="drawer-section-label">Navigation</span>
            {NAV_LINKS.map(({ id, label, icon, path, special }, index) => (
              <NavLink
                key={id}
                to={path}
                end={path === '/'}
                className={({ isActive }) => getDrawerClass(isActive, special)}
                onClick={() => setDrawer(false)}
                style={drawerAnimating ? {
                  animationDelay: `${0.05 + index * 0.06}s`,
                } : undefined}
              >
                {icon}
                {label}
              </NavLink>
            ))}
          </nav>

          {/* Drawer footer */}
          <div className="drawer-footer">
            {onlineCount !== null && (
              <div className="drawer-online-pill">
                <span className="navbar-online-dot" />
                <MdGroups style={{ fontSize: '15px' }} />
                {onlineCount} players online
              </div>
            )}

            {/* Copy IP in drawer */}
            <button
              className={`drawer-copy-btn ${copied ? 'copied' : ''}`}
              onClick={handleCopy}
            >
              {copied ? <MdCheckCircle /> : <MdContentCopy />}
              {copied ? 'Copied!' : `Copy IP — ${SERVER_IP}`}
            </button>

            <Link
              to="/store"
              className="drawer-store-btn"
              onClick={() => setDrawer(false)}
            >
              <MdStorefront />
              Visit Store
            </Link>
          </div>
        </div>
      </div>
    </>
  );
};

export default Navbar;
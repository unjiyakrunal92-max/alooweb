import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import {
  MdHome, MdHowToVote, MdStorefront, MdLeaderboard, MdRule, MdEmail,
  MdFavorite, MdDns, MdGavel, MdMenu, MdClose, MdOpenInNew,
} from 'react-icons/md';
import { fetchPlayers } from '../utils/api';
import CopyButton from './CopyButton';
import logo from '../assets/potato.svg';
import '../styles/Navbar.css';

const primary = [
  ['/', 'Home', MdHome],
  ['/vote', 'Vote', MdHowToVote],
  ['/store', 'Store', MdStorefront],
  ['/leaderboard', 'Leaderboard', MdLeaderboard],
  ['/donators', 'Donators', MdFavorite],
  ['/auction', 'Auction', MdGavel],
  ['/rules', 'Rules', MdRule],
  ['/contact', 'Contact', MdEmail],
  ['/hosting', 'Hosting', MdDns],
];

const TOP_BAR = {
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

function Announcement() {
  const [dismissed, dismiss] = useState(false);
  const [now, tick] = useState(Date.now);
  const remaining = Date.parse(TOP_BAR.endsAt) - now;
  useEffect(() => {
    if (dismissed) return;
    const timer = setInterval(() => tick(Date.now()), 60000);
    return () => clearInterval(timer);
  }, [dismissed]);

  if (!TOP_BAR.enabled || dismissed || remaining <= 0) return null;
  return (
    <aside className="promotion" aria-label="Hosting promotion">
      <a href={TOP_BAR.link} target="_blank" rel="noreferrer">
        <b>{TOP_BAR.badge}</b> {TOP_BAR.offerText}
        <span> &middot; {TOP_BAR.rewardPrefix} {TOP_BAR.rewardHighlight} {TOP_BAR.rewardSuffix}</span>
      </a>
      <CopyButton value={TOP_BAR.promoCode} label={TOP_BAR.promoCode} />
      <span>{Math.ceil(remaining / 86400000)}d left</span>
      <a href={TOP_BAR.link} target="_blank" rel="noreferrer">{TOP_BAR.buttonText} <MdOpenInNew /></a>
      <button aria-label="Dismiss announcement" onClick={() => dismiss(true)}><MdClose /></button>
    </aside>
  );
}

export default function Navbar() {
  const { pathname } = useLocation();
  const [online, setOnline] = useState(null);
  const drawer = useRef(null);
  const desktopNav = useRef(null);

  useLayoutEffect(() => {
    const nav = desktopNav.current;
    const current = nav.querySelector('.current');
    const align = () => {
      if (!current || !nav.offsetWidth) {
        nav.removeAttribute('data-selected');
        return;
      }
      nav.style.setProperty('--link-x', current.offsetLeft + 'px');
      nav.style.setProperty('--link-width', current.offsetWidth + 'px');
      nav.setAttribute('data-selected', '');
    };
    align();
    const observer = new ResizeObserver(align);
    observer.observe(nav);
    nav.querySelectorAll('a').forEach(link => observer.observe(link));
    return () => observer.disconnect();
  }, [pathname]);

  useEffect(() => {
    let live = true;
    fetchPlayers(200).then(players => {
      if (live) setOnline(players.filter(player => player.is_online).length);
    }).catch(() => {});
    return () => { live = false; };
  }, []);

  useEffect(() => {
    drawer.current?.close();
  }, [pathname]);

  function link([url, name, Icon]) {
    const alias = (url === '/store' && pathname === '/ranks') ||
      (url === '/leaderboard' && pathname.startsWith('/profile/'));
    return (
      <NavLink key={url} to={url} className={({ isActive }) => isActive || alias ? 'current' : ''}
        onClick={() => { drawer.current?.close(); }}>
        <Icon aria-hidden="true" />{name}
      </NavLink>
    );
  }

  return (
    <header className="world-header">
      <Announcement />
      <div className="world-bar">
        <Link className="world-brand" to="/" aria-label="AlooSMP home">
          <img src={logo} alt="" /><span>Aloo<b>SMP</b></span>
        </Link>
        <nav ref={desktopNav} className="world-links" aria-label="Main navigation">
          {primary.map(link)}
        </nav>
        <div className="world-copy">
          <CopyButton />
          {online !== null && <small>{online} online</small>}
        </div>
        <button className="world-menu" aria-label="Open navigation" aria-haspopup="dialog"
          onClick={() => drawer.current.showModal()}><MdMenu /></button>
      </div>
      <dialog className="world-drawer" ref={drawer} aria-label="Navigation"
        onClick={event => { if (event.target === drawer.current) drawer.current.close(); }}>
        <div>
          <header>Season 5<button onClick={() => drawer.current.close()} aria-label="Close navigation"><MdClose /></button></header>
          <nav aria-label="Mobile navigation">{primary.map(link)}</nav>
          <CopyButton label="play.aloosmp.fun" />
        </div>
      </dialog>
    </header>
  );
}

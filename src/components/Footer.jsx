import { Link } from 'react-router-dom';
import '../styles/Footer.css';
import {
  MdDns,
  MdChevronRight,
  MdHome,
  MdMap,
  MdLeaderboard,
  MdRule,
  MdEmail,
  MdStorefront,
  MdFavorite,
  MdHowToVote,
  MdChat,
  MdOndemandVideo,
  MdTag,
  MdCameraAlt,
  MdLocalFireDepartment,
} from 'react-icons/md';
import LOGO from '../assets/potato.svg';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-inner">
        {/* ── Brand Column ── */}
        <div className="footer-brand">
          <div className="footer-logo-row">
            <div className="footer-logo-img">
              <img src={LOGO} alt="AlooSMP" />
            </div>
            <span className="footer-logo-name">
              <span>Aloo</span>SMP
            </span>
          </div>

          <p className="footer-brand-desc">
            India&apos;s premier 24/7 Minecraft Survival SMP &amp; 2b2t India Anarchy network. Java
            &amp; Bedrock cross-play with live leaderboards and zero whitelist.
          </p>

          <div className="footer-ip-pill">
            <MdDns />
            <span>play.aloosmp.fun</span>
          </div>

          <div className="footer-socials">
            <a
              href="https://discord.gg/Ecf6UJq8MR"
              target="_blank"
              rel="noopener noreferrer"
              className="footer-social-btn discord"
              aria-label="Discord"
            >
              <MdChat />
            </a>
            <a
              href="https://youtube.com/@mralooyt"
              target="_blank"
              rel="noopener noreferrer"
              className="footer-social-btn youtube"
              aria-label="YouTube"
            >
              <MdOndemandVideo />
            </a>
            <a
              href="https://twitter.com/mralooyt"
              target="_blank"
              rel="noopener noreferrer"
              className="footer-social-btn twitter"
              aria-label="Twitter / X"
            >
              <MdTag />
            </a>
            <a
              href="https://instagram.com/mralooyt"
              target="_blank"
              rel="noopener noreferrer"
              className="footer-social-btn instagram"
              aria-label="Instagram"
            >
              <MdCameraAlt />
            </a>
          </div>
        </div>

        {/* ── Navigation Column ── */}
        <div className="footer-col">
          <p className="footer-col-title">Navigation</p>
          <ul className="footer-links">
            <li><Link to="/"><MdChevronRight /><MdHome /> Home</Link></li>
            <li><Link to="/maps"><MdChevronRight /><MdMap /> Maps</Link></li>
            <li><Link to="/leaderboard"><MdChevronRight /><MdLeaderboard /> Leaderboard</Link></li>
            <li><Link to="/vote"><MdChevronRight /><MdHowToVote /> Vote</Link></li>
            <li><Link to="/store"><MdChevronRight /><MdStorefront /> Store &amp; Ranks</Link></li>
            <li><Link to="/hosting"><MdChevronRight /><MdDns /> Hosting</Link></li>
          </ul>
        </div>

        {/* ── Server Column ── */}
        <div className="footer-col">
          <p className="footer-col-title">Server</p>
          <ul className="footer-links">
            <li><Link to="/2b2t-india"><MdChevronRight /><MdLocalFireDepartment /> 2b2t India Anarchy</Link></li>
            <li><a href="/#join"><MdChevronRight /><MdDns /> How to Join</a></li>
            <li><Link to="/rules"><MdChevronRight /><MdRule /> Rules</Link></li>
            <li><a href="/#faq"><MdChevronRight /><MdHowToVote /> FAQ</a></li>
            <li><Link to="/donators"><MdChevronRight /><MdFavorite /> Donators</Link></li>
            <li><Link to="/contact"><MdChevronRight /><MdEmail /> Contact</Link></li>
          </ul>
        </div>

        {/* ── Status Column ── */}
        <div className="footer-col">
          <p className="footer-col-title">Server Status</p>

          <div className="footer-status-badge">
            <span className="footer-status-dot" />
            Online 24/7
          </div>

          <ul className="footer-links">
            <li><a href="/#about-server"><MdChevronRight /> Bedrock Port 19132 (Main)</a></li>
            <li><a href="/#about-server"><MdChevronRight /> Java Port 19140</a></li>
            <li><a href="/#about-server"><MdChevronRight /> India Hosted</a></li>
            <li><a href="/#about-server"><MdChevronRight /> 99.9% Uptime</a></li>
            <li>
              <a href="https://discord.gg/Ecf6UJq8MR" target="_blank" rel="noopener noreferrer">
                <MdChevronRight /> Support Ticket
              </a>
            </li>
          </ul>
        </div>
      </div>

      {/* ── Bottom Bar ── */}
      <div className="footer-bottom">
        <p className="footer-copy">
          © 2026 <span>AlooSMP</span> · Not affiliated with Mojang or Microsoft · Made in India
        </p>
        <ul className="footer-bottom-links">
          <li><Link to="/rules">Rules</Link></li>
          <li><Link to="/vote">Vote</Link></li>
          <li><Link to="/hosting">Hosting</Link></li>
          <li><Link to="/contact">Contact</Link></li>
        </ul>
      </div>
    </footer>
  );
};

export default Footer;

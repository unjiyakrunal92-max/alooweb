import { FaDiscord, FaYoutube, FaInstagram, FaTwitter } from 'react-icons/fa';
import Footer from '../components/Footer';
import { useState, useEffect } from 'react';
import '../styles/Contact.css';
import {
  MdPeople,
  MdHelp,
  MdBugReport,
  MdBusinessCenter,
  MdArrowForward,
  MdStar,
  MdShield,
  MdSecurity,
  MdCode,
  MdTag,
} from 'react-icons/md';

function StaffSkin({ ign }) {
  const [fallback, setFallback] = useState(false);
  return (
    <div className="contact-staff-avatar" aria-hidden="true">
      {fallback ? (
        <svg viewBox="0 0 16 32" shapeRendering="crispEdges">
          <path fill="#985e3e" d="M4 0h8v8H4zM0 12h4v8H0zM12 12h4v8h-4z" />
          <path fill="#34201b" d="M4 0h8v3h-2V2H5v2H4zM6 6h4v1H6z" />
          <path fill="white" d="M5 4h2v1H5zM9 4h2v1H9z" />
          <path fill="currentColor" d="M0 8h16v5h-4v7H4v-7H0z" />
          <path fill="#34453f" d="M4 20h8v12H4z" />
          <path fill="#171f1e" d="M4 30h8v2H4zM7 21h1v9H7z" />
        </svg>
      ) : (
        <img width="110" height="220" loading="lazy" decoding="async" alt=""
          src={'https://mc-heads.net/body/' + encodeURIComponent(ign) + '/220'}
          onError={() => setFallback(true)} />
      )}
    </div>
  );
}

const DISCORD_LINK = 'https://discord.gg/Ecf6UJq8MR';
const DISCORD_CODE = 'Ecf6UJq8MR';

// ── Support channel cards ──
const CHANNELS = [
  {
    id: 'support',
    cls: 'support',
    icon: <MdHelp />,
    title: 'General Support',
    desc: 'Got a question about gameplay, ranks, or how something works? Open a #support ticket and our helpers will assist.',
    linkText: 'Open Support Ticket',
  },
  {
    id: 'report',
    cls: 'report',
    icon: <MdBugReport />,
    title: 'Report a Player / Bug',
    desc: 'Caught a hacker or found a bug/exploit? Use #report with evidence (screenshots/video) for fast staff action.',
    linkText: 'Open Report Ticket',
  },
  {
    id: 'business',
    cls: 'business',
    icon: <MdBusinessCenter />,
    title: 'Business & Partnerships',
    desc: 'YouTubers, content creators, or businesses interested in partnering with AlooSMP — reach out here.',
    linkText: 'Contact Business Team',
  },
];

// ── Staff team ──
const STAFF = [
  { name: 'MrAlooYT',    role: 'owner',  roleLabel: 'Owner', ign: "TheBiswas001" },
  { name: 'ITZ_KRUNAL', role: 'admin',  roleLabel: 'Admin' , ign: "goku"},
  { name: 'Gtronnn',   role: 'admin', roleLabel: 'Admin', ign: "Jpanoz" },
  { name: 'Apex', role: 'developer', roleLabel: 'Senior Developer', ign: 'Apex' },
  { name: 'HARISHMEENA', role: 'mod',    roleLabel: 'Moderator', ign: "Harishmeena7777" },
];

const ROLE_ICON = {
  owner: <MdStar />,
  admin: <MdShield />,
  mod: <MdSecurity />,
  developer: <MdCode />,
};

// ── Ticket steps ──
const TICKET_STEPS = [
  { num: 1, title: 'Join Discord', desc: 'Accept the AlooSMP invite and sign in to Discord.' },
  { num: 2, title: 'Go to #tickets', desc: 'Find the tickets channel in the sidebar and click "Create Ticket".' },
  { num: 3, title: 'Choose Category', desc: 'Select Support, Report, or Business based on your issue.' },
  { num: 4, title: 'Share details', desc: 'Send your player name and screenshots. Staff usually reply in 1-24 hours.' },
];

const Contact = () => {
  const [memberCount, setMemberCount] = useState(0);
  const [onlineCount, setOnlineCount] = useState(0);

  useEffect(() => {
    const fetchDiscordStats = async () => {
      try {
        const response = await fetch(
          `https://discord.com/api/v10/invites/${DISCORD_CODE}?with_counts=true`
        );
        const data = await response.json();
        
        if (data && data.approximate_member_count) {
          setMemberCount(data.approximate_member_count);
          setOnlineCount(data.approximate_presence_count);
        }
      } catch (error) {
        console.error('Failed to fetch Discord stats:', error);
        setMemberCount(0);
      }
    };

    fetchDiscordStats();
    
    // Refresh stats every 60 seconds
    const interval = setInterval(fetchDiscordStats, 60000);
    return () => clearInterval(interval);
  }, []);

  return (
    <>
      <div className="contact-page">
        <div className="contact-inner">

          {/* ══ HERO ══ */}
          <div className="contact-hero">
            <div className="contact-discord-icon"><FaDiscord /> AlooSMP Discord</div>
            <h1 className="contact-hero-title">Player <span>Support</span></h1>
            <p className="contact-hero-desc">Need help with a rank, a bug or another player? Open a private ticket on Discord to talk to the staff team.</p>
            {memberCount > 0 && (
              <div className="contact-hero-stats">
                {onlineCount > 0 && <span><i />{onlineCount.toLocaleString()} online</span>}
                <span><MdPeople /> {memberCount.toLocaleString()} members</span>
              </div>
            )}

            <a
              href={DISCORD_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-discord-btn"
            >
              <FaDiscord />
              Join Discord Server
            </a>
          </div>

          {/* ══ TICKET STEPS ══ */}
          <div className="contact-ticket-section">
            <h2 className="contact-ticket-title">
              How to Open a <span>Support Ticket</span>
            </h2>
            <div className="contact-ticket-steps">
              {TICKET_STEPS.map(step => (
                <div className="contact-ticket-step" key={step.num}>
                  <div className="contact-ticket-circle">0{step.num}</div>
                  <div className="contact-ticket-step-title">{step.title}</div>
                  <p className="contact-ticket-step-desc">{step.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* ══ SUPPORT CHANNELS ══ */}
          <p className="contact-section-title">
            <MdHelp /> How Can We Help?
          </p>
          <div className="contact-channels-grid">
            {CHANNELS.map(ch => (
              <a
                href={DISCORD_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className={`contact-channel-card ${ch.cls}`}
                key={ch.id}
              >
                <div className="contact-channel-icon">{ch.icon}</div>
                <h3 className="contact-channel-title">{ch.title}</h3>
                <p className="contact-channel-desc">{ch.desc}</p>
                <span className="contact-channel-link">
                  {ch.linkText} <MdArrowForward />
                </span>
              </a>
            ))}
          </div>

          {/* ══ STAFF TEAM ══ */}
          <section className="staff-showcase" aria-labelledby="staff-title">
            <h2 className="contact-section-title" id="staff-title"><MdShield /> Meet the team</h2>
            <ul className="contact-staff-grid">
              {STAFF.map(s => (
                <li className={'contact-staff-card ' + s.role} key={s.name}>
                  <StaffSkin ign={s.ign} />
                  <h3 className="contact-staff-name">{s.name}</h3>
                  <span className="contact-staff-role">{ROLE_ICON[s.role]} {s.roleLabel}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* ══ SOCIAL LINKS ══ */}
          <p className="contact-section-title">
            <MdTag /> Follow Us Everywhere
          </p>
          <div className="contact-socials-grid">
            <a
              href={DISCORD_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-social-card discord"
            >
              <div className="contact-social-icon"><FaDiscord /></div>
              <div>
                <div className="contact-social-name">Discord</div>
                <div className="contact-social-handle">discord.gg/{DISCORD_CODE}</div>
              </div>
            </a>
            <a
              href="https://www.youtube.com/channel/UC6HSmmedr66rzh-goYViNIw"
              target="_blank"
              rel="noopener noreferrer"
              className="contact-social-card youtube"
            >
              <div className="contact-social-icon"><FaYoutube /></div>
              <div>
                <div className="contact-social-name">YouTube</div>
                <div className="contact-social-handle">@mralooyt</div>
              </div>
            </a>
            <a
              href="https://twitter.com/mralooyt"
              target="_blank"
              rel="noopener noreferrer"
              className="contact-social-card twitter"
            >
              <div className="contact-social-icon"><FaTwitter /></div>
              <div>
                <div className="contact-social-name">Twitter / X</div>
                <div className="contact-social-handle">@mralooyt</div>
              </div>
            </a>
            <a
              href="https://instagram.com/mralooyt"
              target="_blank"
              rel="noopener noreferrer"
              className="contact-social-card instagram"
            >
              <div className="contact-social-icon"><FaInstagram /></div>
              <div>
                <div className="contact-social-name">Instagram</div>
                <div className="contact-social-handle">@mralooyt</div>
              </div>
            </a>
          </div>

        </div>
      </div>
      <Footer />
    </>
  );
};

export default Contact;
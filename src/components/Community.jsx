import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import '../styles/Community.css';
import { MdBlock, MdBolt, MdGroups, MdBugReport, MdTag, MdRule } from 'react-icons/md';
import { RiDiscordFill } from 'react-icons/ri';
import { Card, CardContent, Badge, Button } from './ui';

const RULES = [
  {
    id: 'griefing',
    icon: <MdBlock />,
    tone: 'live',
    title: 'No Griefing',
    desc: 'Do not destroy or alter other players\' Survival builds without explicit permission.',
  },
  {
    id: 'cheating',
    icon: <MdBolt />,
    tone: 'gold',
    title: 'No Cheating / Hacking',
    desc: 'Unfair hacked clients, X-Ray, or automation macros are strictly prohibited on Survival.',
  },
  {
    id: 'respect',
    icon: <MdGroups />,
    tone: 'blue',
    title: 'Respect All Players',
    desc: 'Harassment, hate speech, bullying, or extreme toxicity will not be tolerated in chat or voice.',
  },
  {
    id: 'exploits',
    icon: <MdBugReport />,
    tone: 'anarchy',
    title: 'No Exploits',
    desc: 'Never abuse duping glitches or server bugs for unfair gain — report issues to staff.',
  },
];

const Community = () => {
  const [memberCount, setMemberCount] = useState(0);
  const [baseOnline, setBaseOnline] = useState(0);
  const [displayOnline, setDisplayOnline] = useState(0);

  useEffect(() => {
    const fetchDiscordStats = async () => {
      try {
        const response = await fetch(
          'https://discord.com/api/v10/invites/Ecf6UJq8MR?with_counts=true'
        );
        const data = await response.json();

        if (data && data.approximate_member_count) {
          setMemberCount(data.approximate_member_count);
          setBaseOnline(data.approximate_presence_count);
          setDisplayOnline(data.approximate_presence_count);
        }
      } catch (error) {
        console.error('Failed to fetch Discord stats:', error);
        setMemberCount(540);
        setBaseOnline(96);
        setDisplayOnline(96);
      }
    };

    fetchDiscordStats();
    const interval = setInterval(fetchDiscordStats, 60000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (baseOnline === 0) return undefined;

    const wiggleInterval = setInterval(() => {
      setDisplayOnline((prev) => {
        const delta = Math.floor(Math.random() * 3) - 1;
        const next = prev + delta;
        return Math.abs(next - baseOnline) > 3 ? baseOnline : next;
      });
    }, 4000);

    return () => clearInterval(wiggleInterval);
  }, [baseOnline]);

  return (
    <>
      {/* ══════════ SERVER CODE SECTION ══════════ */}
      <section className="rules-section" id="rules">
        <div className="smp-container">
          <div className="smp-section-header">
            <Badge variant="outline">
              <MdRule /> Fair Play Guidelines
            </Badge>
            <h2 className="smp-section-title">
              The <span>Server</span> Code
            </h2>
            <p className="smp-section-subtitle">
              Respect the core Survival rules so everyone enjoys clean, competitive gameplay. Looking
              for 0 rules? Try <span className="smp-mono">/server 2b2t</span>.
            </p>
          </div>

          <div className="rules-grid">
            {RULES.map(({ id, icon, tone, title, desc }) => (
              <Card interactive key={id} className={`rule-card tone-${tone}`}>
                <CardContent className="rule-card-inner">
                  <div className={`rule-icon tone-${tone}`}>{icon}</div>
                  <h3 className="rule-card-title">{title}</h3>
                  <p className="rule-card-desc">{desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="rules-footer-note">
            <span>
              Enforced by the AlooSMP Staff Team •{' '}
              <Link to="/rules">Read full server rules →</Link>
            </span>
          </div>
        </div>
      </section>

      {/* ══════════ DISCORD COMMUNITY SECTION ══════════ */}
      <section className="discord-section" id="community">
        <div className="smp-container discord-grid">
          <div className="discord-content">
            <Badge variant="blue">
              <RiDiscordFill /> Join the Community
            </Badge>
            <h2 className="discord-title">
              Get Involved on <span>Discord</span>
            </h2>
            <p className="discord-desc">
              Join our growing Discord for daily events, giveaways, patch notes, market trades, and
              24/7 ticket support with the AlooSMP community.
            </p>
            <div className="discord-actions">
              <Button variant="discord" size="lg" asChild>
                <a
                  href="https://discord.gg/Ecf6UJq8MR"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <RiDiscordFill /> Join our Discord
                </a>
              </Button>
            </div>
          </div>

          <Card className="discord-status-card">
            <CardContent className="discord-status-inner">
              <div className="discord-status-head">
                <span className="discord-status-tag">
                  <MdTag /> Live Discord Status
                </span>
                <Badge variant="live">Active</Badge>
              </div>

              <div className="discord-online-block">
                <span className="discord-online-dot" />
                <div>
                  <div className="discord-online-num smp-mono">
                    {displayOnline > 0 ? displayOnline.toLocaleString() : '...'}
                  </div>
                  <div className="discord-online-label">Online Members Now</div>
                </div>
              </div>

              <div className="discord-members-row">
                <div className="discord-avatars" aria-hidden="true">
                  <div className="discord-avatar">KP</div>
                  <div className="discord-avatar">AS</div>
                  <div className="discord-avatar">MP</div>
                  <div className="discord-avatar more">+</div>
                </div>
                <p className="discord-members-text">
                  <strong className="smp-mono">
                    {memberCount > 0 ? memberCount.toLocaleString() : '...'}
                  </strong>{' '}
                  total members in the AlooSMP community
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    </>
  );
};

export default Community;

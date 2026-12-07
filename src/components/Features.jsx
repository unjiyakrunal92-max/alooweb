import '../styles/Features.css';
import {
  MdStar,
  MdShield,
  MdTrendingUp,
  MdGroups,
  MdStorefront,
  MdMap,
  MdBolt,
} from 'react-icons/md';
import { Card, CardContent, Badge } from './ui';

const FEATURES = [
  {
    id: 'survival-anarchy',
    icon: <MdShield />,
    badgeVariant: 'anarchy',
    tag: 'Dual Realms',
    title: 'Survival SMP & 2b2t India',
    desc: 'Play protected Survival with friends or jump into raw zero-rules 2b2t India anarchy anytime via /server 2b2t.',
  },
  {
    id: 'economy',
    icon: <MdStorefront />,
    badgeVariant: 'live',
    tag: 'Economy',
    title: 'Player Economy & AH',
    desc: 'A fully player-driven marketplace with AxAuctions, chest shops, trading, and balanced server GUI shops.',
  },
  {
    id: 'clans',
    icon: <MdGroups />,
    badgeVariant: 'blue',
    tag: 'Social',
    title: 'Clan Wars & Claims',
    desc: 'Protect builds with GriefPrevention claims, form rival factions, and battle across seasonal events.',
  },
  {
    id: 'leaderboard',
    icon: <MdTrendingUp />,
    badgeVariant: 'live',
    tag: 'Competitive',
    title: 'Live Web Leaderboards',
    desc: 'Real-time kill counts, wealth rankings, and playtime synced directly to your online AlooSMP player profile.',
  },
  {
    id: 'events',
    icon: <MdStar />,
    badgeVariant: 'gold',
    tag: 'Events',
    title: 'Crates & Season Drops',
    desc: 'Claim daily vote keys, rare crate vouchers, ChatGames prizes, and limited-time seasonal challenges.',
  },
  {
    id: 'performance',
    icon: <MdBolt />,
    badgeVariant: 'blue',
    tag: 'Performance',
    title: 'Low-Ping India Host',
    desc: 'Mumbai-hosted high-clock servers engineered for smooth cross-play TPS on Java, Bedrock, and PojavLauncher.',
  },
];

const Features = () => {
  return (
    <section className="features-section" id="features">
      <div className="smp-container">
        <div className="smp-section-header">
          <Badge variant="blue">
            <MdMap /> What We Offer
          </Badge>
          <h2 className="smp-section-title">
            Built for <span>Survivors</span> &amp; Raiders
          </h2>
          <p className="smp-section-subtitle">
            Everything you need for an unforgettable multiplayer adventure — custom-crafted for the
            AlooSMP community.
          </p>
        </div>

        <div className="features-grid">
          {FEATURES.map(({ id, icon, badgeVariant, tag, title, desc }) => (
            <Card interactive className="feature-card" key={id}>
              <CardContent className="feature-card-inner">
                <div className="feature-card-top">
                  <div className={`feature-icon-wrap tone-${badgeVariant}`}>{icon}</div>
                  <Badge variant={badgeVariant}>{tag}</Badge>
                </div>
                <h3 className="feature-card-title">{title}</h3>
                <p className="feature-card-desc">{desc}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;

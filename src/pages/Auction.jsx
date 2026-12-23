import '../styles/LandingTheme.css';
import '../styles/Auction.css';
import Footer from '../components/Footer';
import {
  MdGavel,
  MdOpenInNew,
  MdArchitecture,
  MdEmojiEvents,
  MdGroups,
  MdVerified,
  MdArrowDownward,
  MdCheckCircle,
} from 'react-icons/md';
import { Badge, Button, Card, CardContent, CardHeader, CardTitle } from '../components/ui';

const AUCTION_URL = 'https://auction.aloosmp.fun';

const AUCTION_PILLARS = [
  {
    id: 'submit',
    icon: <MdArchitecture />,
    tone: 'blue',
    step: '01',
    title: 'Showcase Your Builds',
    desc: 'Submit your survival bases, medieval towns, megabuilds, or redstone creations built on AlooSMP for the whole community to inspect.',
  },
  {
    id: 'bid',
    icon: <MdGavel />,
    tone: 'gold',
    step: '02',
    title: 'Live Build Bidding',
    desc: 'Browse featured builds on auction.aloosmp.fun, place bids in real time, and compete fairly for standout creations and plots.',
  },
  {
    id: 'rewards',
    icon: <MdEmojiEvents />,
    tone: 'live',
    step: '03',
    title: 'Earn Rewards & Fame',
    desc: 'Top builders and auction winners earn in-game wealth, crate keys, and permanent spotlight across the AlooSMP community.',
  },
  {
    id: 'crossplay',
    icon: <MdGroups />,
    tone: 'blue',
    step: '04',
    title: 'Java & Bedrock Open',
    desc: 'Whether you play on Bedrock (Port 19132) or Java (Port 25800) on play.aloosmp.fun, every player can participate.',
  },
];

const AUCTION_HIGHLIGHTS = [
  'Verified AlooSMP builds crafted in real survival worlds',
  'Transparent bidding and listing details at auction.aloosmp.fun',
  'Open to both Cracked & Premium Java and Bedrock players',
  'Direct community support and announcements via AlooSMP Discord',
];

const Auction = () => {
  return (
    <div className="landing-root auction-page">
      <div className="smp-container auction-container">
        {/* ════════ HERO SHOWCASE ════════ */}
        <section className="auction-hero" aria-label="AlooSMP Build Auction">
          <div className="auction-hero-content">
            <Badge variant="gold" className="auction-hero-badge">
              <MdGavel /> AlooSMP Build Auction
            </Badge>

            <h1 className="auction-title">
              Bid, Showcase &amp; Win on the <span>Build Auction</span>
            </h1>

            <p className="auction-subtitle">
              Discover standout survival builds from across <strong>AlooSMP</strong>, participate in
              live community auctions, and launch straight into our dedicated auction portal.
            </p>

            <div className="auction-actions">
              <Button variant="gold" size="lg" asChild>
                <a href={AUCTION_URL} target="_blank" rel="noopener noreferrer">
                  <MdGavel /> Go to Auction <MdOpenInNew />
                </a>
              </Button>
              <Button variant="outline" size="lg" asChild>
                <a href="#what-is-build-auction">
                  <MdArrowDownward /> What is Build Auction?
                </a>
              </Button>
            </div>
          </div>

          <Card className="auction-portal-card">
            <CardHeader className="auction-portal-header">
              <div className="auction-portal-top">
                <CardTitle as="h2">Official Auction Portal</CardTitle>
                <Badge variant="live">
                  <span className="auction-live-dot" /> Live
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="auction-portal-body">
              <div className="auction-url-box">
                <span className="auction-url-label">Portal Address</span>
                <code className="auction-url-code smp-mono">auction.aloosmp.fun</code>
              </div>

              <ul className="auction-checklist">
                {AUCTION_HIGHLIGHTS.map((item) => (
                  <li key={item}>
                    <MdCheckCircle />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <Button variant="primary" size="md" asChild className="auction-portal-btn">
                <a href={AUCTION_URL} target="_blank" rel="noopener noreferrer">
                  Open auction.aloosmp.fun <MdOpenInNew />
                </a>
              </Button>
            </CardContent>
          </Card>
        </section>

        {/* ════════ WHAT IS BUILD AUCTION? ════════ */}
        <section
          id="what-is-build-auction"
          className="auction-explainer"
          aria-labelledby="build-auction-heading"
        >
          <div className="smp-section-header">
            <Badge variant="blue">
              <MdVerified /> How It Works
            </Badge>
            <h2 id="build-auction-heading" className="smp-section-title">
              What Is <span>Build Auction</span>?
            </h2>
            <p className="smp-section-subtitle">
              AlooSMP Build Auction is our dedicated platform where players showcase custom survival
              builds, run community auctions, and compete for top rewards.
            </p>
          </div>

          <div className="auction-pillars-grid">
            {AUCTION_PILLARS.map(({ id, icon, tone, step, title, desc }) => (
              <Card interactive key={id} className="auction-pillar-card">
                <CardContent className="auction-pillar-inner">
                  <div className="auction-pillar-top">
                    <div className={`auction-pillar-icon tone-${tone}`}>{icon}</div>
                    <span className="auction-pillar-step smp-mono">Step {step}</span>
                  </div>
                  <h3 className="auction-pillar-title">{title}</h3>
                  <p className="auction-pillar-desc">{desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* ════════ BOTTOM CTA BANNER ════════ */}
        <Card className="auction-cta-card">
          <CardContent className="auction-cta-inner">
            <div className="auction-cta-copy">
              <h3>Ready to explore live AlooSMP build auctions?</h3>
              <p>
                Visit <strong>auction.aloosmp.fun</strong> to browse active listings or place your
                next bid.
              </p>
            </div>
            <Button variant="gold" size="lg" asChild>
              <a href={AUCTION_URL} target="_blank" rel="noopener noreferrer">
                <MdGavel /> Go to Auction <MdOpenInNew />
              </a>
            </Button>
          </CardContent>
        </Card>
      </div>

      <Footer />
    </div>
  );
};

export default Auction;

import { useState } from 'react';
import '../styles/LandingTheme.css';
import '../styles/Store.css';
import Footer from '../components/Footer';
import {
  MdStorefront,
  MdCheckCircle,
  MdOpenInNew,
  MdBolt,
  MdLocalOffer,
  MdAttachMoney,
  MdAcUnit,
  MdPublic,
  MdAutoAwesome,
  MdWorkspacePremium,
  MdFavorite,
  MdHelpOutline,
  MdTableChart,
  MdDiamond,
} from 'react-icons/md';
import { RiDiscordFill } from 'react-icons/ri';
import {
  DISCORD_INVITE,
  RANKS,
  CRATE_KEYS,
  RANK_COMPARE_ROWS,
  GLOBAL_BENEFITS,
  STORE_FAQS,
} from '../data/storeData';
import {
  Badge,
  Button,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
  Tabs,
  TabsList,
  TabsTrigger,
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from '../components/ui';
import {
  PixelBanana,
  PixelSword,
  PixelCrown,
  PixelStarCrown,
  PixelKey,
  PixelGem,
  PixelChest,
  PixelSpark,
  PixelCoin,
} from '../components/ui/PixelIcons';


const RANK_ICON_MAP = {
  banana: <PixelBanana />,
  sword: <PixelSword />,
  crown: <PixelCrown />,
  starcrown: <PixelStarCrown />,
};

const KEY_ICON_MAP = {
  key: <PixelKey />,
  gem: <PixelGem />,
  chest: <PixelChest />,
  spark: <PixelSpark />,
};

const BENEFIT_ICON_MAP = {
  spawn: <MdPublic />,
  discord: <RiDiscordFill />,
  hof: <PixelStarCrown />,
};

const Store = () => {
  const [activeTab, setActiveTab] = useState('all');
  const [selectedBundles, setSelectedBundles] = useState({
    crate: 0,
    rare: 0,
    ultimate: 0,
    fortune: 0,
  });

  const handleSelectBundle = (tierId, bIdx) => {
    setSelectedBundles((prev) => ({ ...prev, [tierId]: bIdx }));
  };

  return (
    <div className="landing-root store-page">
      {/* Smooth Scrubbed Top Scroll Progress Bar */}
      <div className="store-scroll-track" aria-hidden="true">
        <div className="store-scroll-bar" />
      </div>

      <div className="store-ambient-bg" aria-hidden="true" />

      <div className="store-container">
        {/* ════════ HERO HEADER ════════ */}
        <header className="store-header">
          <div className="store-hero-badges">
            <Badge variant="gold">
              <MdStorefront /> AlooSMP Official Store
            </Badge>
            <Badge variant="blue">
              <RiDiscordFill /> Discord checkout
            </Badge>
            <Badge variant="live">
              <PixelCoin /> Java 19140 · Bedrock 19132
            </Badge>
          </div>

          <h1 className="store-title">
            Ranks &amp; <span>Crate Keys</span>
          </h1>

          <p className="store-sub">
            Compare monthly perks or pick a key bundle. Choose Buy to open a store ticket on Discord.
          </p>

          <div className="store-tabs-wrap">
            <Tabs value={activeTab} onValueChange={setActiveTab}>
              <TabsList className="store-tabs-list">
                <TabsTrigger value="all">
                  <MdAutoAwesome /> All Items
                </TabsTrigger>
                <TabsTrigger value="ranks">
                  <MdWorkspacePremium /> Server Ranks ({RANKS.length})
                </TabsTrigger>
                <TabsTrigger value="keys">
                  <PixelKey /> Crate Keys ({CRATE_KEYS.length})
                </TabsTrigger>
              </TabsList>
            </Tabs>
          </div>
        </header>

        {/* ════════ SERVER RANKS SECTION ════════ */}
        {(activeTab === 'all' || activeTab === 'ranks') && (
          <section className="store-section">
            <div className="store-sec-header">
              <div>
                <Badge variant="gold" className="store-sec-badge">
                  <PixelCrown /> Monthly VIP Tiers
                </Badge>
                <h2 className="store-sec-title">
                  Server <span>Ranks</span>
                </h2>
              </div>
              <div className="store-sec-note">
                <RiDiscordFill className="note-discord-ico" />
                <span>Fast manual &amp; ticket activation on Discord</span>
              </div>
            </div>

            <div className="ranks-grid">
              {RANKS.map((rank) => (
                <Card
                  key={rank.id}
                  interactive
                  className={`rank-card ${rank.featured ? 'featured' : ''}`}
                  style={{ '--rank-accent': rank.accent }}
                >
                  {rank.featured && (
                    <Badge variant="gold" className="rank-popular-ribbon">
                      <PixelSpark /> Most Popular
                    </Badge>
                  )}

                  <CardHeader className="rank-header">
                    <div className="rank-icon-badge">{RANK_ICON_MAP[rank.iconKey]}</div>
                    <CardTitle className="rank-name">{rank.name}</CardTitle>
                    <div className="rank-price-row">
                      <span className="rank-price smp-mono">₹{rank.price}</span>
                      <span className="rank-period">/ month</span>
                    </div>
                  </CardHeader>

                  <CardContent className="rank-body">
                    <div className="rank-meta-box">
                      <div className="rank-meta-row">
                        <span className="rank-meta-lbl">
                          <MdLocalOffer className="meta-ico tag" /> Chat Tag
                        </span>
                        <span className="rank-meta-val tag-pill">{rank.tag}</span>
                      </div>
                      <div className="rank-meta-row">
                        <span className="rank-meta-lbl">
                          <MdAttachMoney className="meta-ico money" /> Starting Cash
                        </span>
                        <span className="rank-meta-val money smp-mono">{rank.money}</span>
                      </div>
                      <div className="rank-meta-row">
                        <span className="rank-meta-lbl">
                          <MdAcUnit className="meta-ico shards" /> Shards
                        </span>
                        <span className="rank-meta-val shards smp-mono">{rank.shards}</span>
                      </div>
                    </div>

                    <div className="rank-perks-title">
                      <PixelSpark /> Perks Included
                    </div>
                    <ul className="rank-perks-list">
                      {rank.perks.map((perk) => (
                        <li
                          key={perk.text}
                          className={`rank-perk-item ${perk.inherited ? 'inherited' : ''}`}
                        >
                          <span className="rank-perk-icon"><MdCheckCircle aria-hidden="true" /></span>
                          <span>{perk.text}</span>
                        </li>
                      ))}
                    </ul>

                    <Button
                      asChild
                      variant={rank.featured ? 'gold' : 'primary'}
                      className="rank-buy-btn"
                    >
                      <a href={DISCORD_INVITE} target="_blank" rel="noopener noreferrer">
                        <RiDiscordFill />
                        Buy {rank.name.replace(' Rank', '')} · ₹{rank.price}
                        <MdOpenInNew />
                      </a>
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Side-by-Side Rank Comparison Matrix */}
            <Card className="store-compare-card">
              <CardHeader className="scc-header">
                <div className="scc-title-row">
                  <MdTableChart className="scc-icon" />
                  <div>
                    <CardTitle>Compare Rank Tiers Side-by-Side</CardTitle>
                    <CardDescription>
                      Every higher rank inherits all perks from the tiers below it.
                    </CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="scc-body">
                <div className="scc-table-scroll">
                  <table className="scc-table">
                    <thead>
                      <tr>
                        <th>Feature</th>
                        {RANKS.map((r) => (
                          <th key={r.id} style={{ color: r.accent }}>
                            <span className="scc-th-inner">
                              {RANK_ICON_MAP[r.iconKey]} {r.name.replace(' Rank', '')}
                            </span>
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {RANK_COMPARE_ROWS.map((row) => (
                        <tr key={row.label}>
                          <td className="scc-row-label">{row.label}</td>
                          {row.values.map((val, idx) => (
                            <td key={RANKS[idx].id} className="smp-mono">
                              {val}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>

            {/* Global Benefits Card */}
            <Card className="global-perks-card">
              <CardHeader className="gpc-header">
                <div className="gpc-title-wrap">
                  <MdDiamond className="gpc-title-ico" />
                  <div>
                    <CardTitle>Included With Every Rank</CardTitle>
                    <CardDescription>
                      Recognition across Spawn, Discord, and the AlooSMP Website
                    </CardDescription>
                  </div>
                </div>
                <Badge variant="gold">
                  <MdBolt /> All Tiers
                </Badge>
              </CardHeader>
              <CardContent className="gpc-body">
                <div className="global-perks-grid">
                  {GLOBAL_BENEFITS.map((b) => (
                    <div
                      className="global-perk-item"
                      key={b.title}
                      style={{ '--gp-color': b.color }}
                    >
                      <div className="gp-icon-box">{BENEFIT_ICON_MAP[b.iconKey]}</div>
                      <div>
                        <div className="gp-title">{b.title}</div>
                        <p className="gp-desc">{b.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="global-perks-footer">
                  <MdFavorite className="gpf-heart" />
                  <span>
                    Every purchase directly funds <strong>AlooSMP</strong> hosting, DDoS protection,
                    and custom updates. Thank you for supporting the community!
                  </span>
                </div>
              </CardContent>
            </Card>
          </section>
        )}

        {/* ════════ CRATE KEYS SECTION ════════ */}
        {(activeTab === 'all' || activeTab === 'keys') && (
          <section className="store-section">
            <div className="store-sec-header">
              <div>
                <Badge variant="blue" className="store-sec-badge">
                  <PixelKey /> ExcellentCrates Bundles
                </Badge>
                <h2 className="store-sec-title">
                  Crate <span>Keys</span>
                </h2>
              </div>
              <div className="store-sec-note">
                <span>Pick a key bundle size &amp; purchase via Discord</span>
              </div>
            </div>

            <div className="keys-grid">
              {CRATE_KEYS.map((keyTier) => {
                const activeBundleIdx = selectedBundles[keyTier.id] || 0;
                const activeBundle = keyTier.bundles[activeBundleIdx];

                return (
                  <Card
                    key={keyTier.id}
                    interactive
                    className="key-card"
                    style={{ '--key-accent': keyTier.accent }}
                  >
                    <CardHeader className="key-header">
                      <div className="key-icon-box">{KEY_ICON_MAP[keyTier.iconKey]}</div>
                      <div>
                        <CardTitle className="key-title">{keyTier.name}</CardTitle>
                        <CardDescription className="key-sub">{keyTier.sub}</CardDescription>
                      </div>
                    </CardHeader>

                    <CardContent className="key-body">
                      <div className="key-bundles-list">
                        {keyTier.bundles.map((bundle, bIdx) => (
                          <button
                            key={bundle.count}
                            type="button"
                            aria-pressed={activeBundleIdx === bIdx}
                            className={`key-bundle-row ${activeBundleIdx === bIdx ? 'selected' : ''}`}
                            onClick={() => handleSelectBundle(keyTier.id, bIdx)}
                          >
                            <span className="bundle-qty">
                              <PixelKey className="bundle-key-ico" /> {bundle.count} Keys
                            </span>
                            <span className="bundle-price smp-mono">₹{bundle.price}</span>
                          </button>
                        ))}
                      </div>

                      <div
                      >
                        <Button asChild variant="primary" className="key-buy-btn">
                          <a href={DISCORD_INVITE} target="_blank" rel="noopener noreferrer">
                            <RiDiscordFill />
                            Buy {activeBundle.count} Keys — ₹{activeBundle.price}
                            <MdOpenInNew />
                          </a>
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </section>
        )}

        {/* ════════ STORE FAQ (Radix Accordion) ════════ */}
        <Card className="store-faq-card">
          <CardHeader className="sfc-header">
            <div className="scc-title-row">
              <MdHelpOutline className="scc-icon" />
              <div>
                <CardTitle>Store FAQ</CardTitle>
                <CardDescription>Ordering, delivery and cross-play</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="sfc-body">
            <Accordion type="single" collapsible defaultValue="delivery">
              {STORE_FAQS.map((faq) => (
                <AccordionItem key={faq.id} value={faq.id}>
                  <AccordionTrigger>{faq.question}</AccordionTrigger>
                  <AccordionContent>{faq.answer}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </CardContent>
        </Card>
        <section className="shop-support">
          <PixelChest />
          <div>
            <h2>Need help?</h2>
            <p>Ask about a rank or check an order with the AlooSMP team.</p>
          </div>
          <Button asChild size="lg">
            <a href={DISCORD_INVITE} target="_blank" rel="noopener noreferrer">
              <RiDiscordFill /> Join Discord <MdOpenInNew />
            </a>
          </Button>
        </section>
      </div>

      <Footer />
    </div>
  );
};

export default Store;

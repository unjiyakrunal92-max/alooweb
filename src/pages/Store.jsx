import { useState, useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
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
  MdEdit,
  MdRestaurant,
  MdDeleteOutline,
  MdHome,
  MdCardGiftcard,
  MdHealing,
  MdBuild,
  MdFlightTakeoff,
  MdRadar,
  MdInventory2,
  MdWbSunny,
  MdStar,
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

gsap.registerPlugin(ScrollTrigger);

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

const PERK_ICON_MAP = {
  check: <MdCheckCircle />,
  edit: <MdEdit />,
  feed: <MdRestaurant />,
  disposal: <MdDeleteOutline />,
  home: <MdHome />,
  kit: <MdCardGiftcard />,
  heal: <MdHealing />,
  craft: <MdBuild />,
  fly: <MdFlightTakeoff />,
  near: <MdRadar />,
  echest: <MdInventory2 />,
  ptime: <MdWbSunny />,
  auto: <MdAutoAwesome />,
  star: <MdStar />,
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

  const pageRef = useRef(null);
  const progressBarRef = useRef(null);
  const keyCtaRefs = useRef({});
  const isFirstTabSwitch = useRef(true);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    const ctx = gsap.context(() => {
      if (progressBarRef.current) {
        gsap.to(progressBarRef.current, {
          scaleX: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: pageRef.current,
            start: 'top top',
            end: 'bottom bottom',
            scrub: 0.2,
          },
        });
      }

      const heroTl = gsap.timeline({
        defaults: { ease: 'power3.out', force3D: true },
      });

      heroTl
        .from('.store-hero-badges > *', {
          y: 12,
          opacity: 0,
          duration: 0.36,
          stagger: 0.05,
          clearProps: 'transform,opacity',
        })
        .from(
          ['.store-title', '.store-sub', '.store-pixel-showcase', '.store-tabs-wrap'],
          {
            y: 18,
            opacity: 0,
            duration: 0.44,
            stagger: 0.06,
            clearProps: 'transform,opacity',
          },
          '-=0.22',
        );

      gsap.to('.store-pixel-float', {
        y: -5,
        duration: 2.4,
        stagger: { each: 0.22, from: 'center' },
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        force3D: true,
      });

      gsap.utils.toArray('.store-sec-header').forEach((header) => {
        gsap.from(header, {
          y: 18,
          opacity: 0,
          duration: 0.44,
          ease: 'power2.out',
          force3D: true,
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: header,
            start: 'top 90%',
            once: true,
          },
        });
      });

      if (document.querySelector('.ranks-grid')) {
        gsap.from('.rank-card', {
          y: 24,
          scale: 0.98,
          opacity: 0.25,
          duration: 0.48,
          stagger: 0.06,
          ease: 'power3.out',
          force3D: true,
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: '.ranks-grid',
            start: 'top 96%',
            once: true,
          },
        });
      }

      if (document.querySelector('.keys-grid')) {
        gsap.from('.key-card', {
          y: 24,
          scale: 0.98,
          opacity: 0.25,
          duration: 0.46,
          stagger: 0.06,
          ease: 'power3.out',
          force3D: true,
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: '.keys-grid',
            start: 'top 96%',
            once: true,
          },
        });
      }

      gsap.utils
        .toArray(['.store-compare-card', '.global-perks-card', '.store-faq-card'])
        .forEach((block) => {
          gsap.from(block, {
            y: 20,
            opacity: 0.25,
            duration: 0.44,
            ease: 'power2.out',
            force3D: true,
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: block,
              start: 'top 97%',
              once: true,
            },
          });
        });

      ScrollTrigger.refresh();
    }, pageRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (isFirstTabSwitch.current) {
      isFirstTabSwitch.current = false;
      return;
    }
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !pageRef.current) {
      return;
    }

    const targets = pageRef.current.querySelectorAll('.rank-card, .key-card');
    if (!targets.length) return;

    gsap.fromTo(
      targets,
      { y: 18, scale: 0.98, opacity: 0 },
      {
        y: 0,
        scale: 1,
        opacity: 1,
        duration: 0.34,
        stagger: 0.045,
        ease: 'power2.out',
        force3D: true,
        clearProps: 'transform,opacity',
      },
    );
  }, [activeTab]);

  const handleSelectBundle = (tierId, bIdx) => {
    setSelectedBundles((prev) => ({ ...prev, [tierId]: bIdx }));
    const btn = keyCtaRefs.current[tierId];
    if (btn && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      gsap.fromTo(
        btn,
        { scale: 0.96 },
        { scale: 1, duration: 0.3, ease: 'back.out(2)', force3D: true, clearProps: 'transform' },
      );
    }
  };

  return (
    <div className="landing-root store-page" ref={pageRef}>
      {/* Smooth Scrubbed Top Scroll Progress Bar */}
      <div className="store-scroll-track" aria-hidden="true">
        <div className="store-scroll-bar" ref={progressBarRef} />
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
              <RiDiscordFill /> Instant Discord Ticket Delivery
            </Badge>
            <Badge variant="live">
              <PixelCoin /> Java 19140 · Bedrock 19132
            </Badge>
          </div>

          <h1 className="store-title">
            Ranks &amp; <span>Crate Keys</span>
          </h1>

          <p className="store-sub">
            Unlock flight, extra homes, starting cash, shards, and crate keys on{' '}
            <strong>AlooSMP</strong>. Clicking any purchase button opens our official{' '}
            <strong>Discord</strong> to complete your order safely.
          </p>

          {/* Pixel Icon Showcase Strip */}
          <div className="store-pixel-showcase" aria-hidden="true">
            <span className="sps-chip yellow store-pixel-float">
              <PixelBanana /> Banana
            </span>
            <span className="sps-chip rose store-pixel-float">
              <PixelSword /> Warrior
            </span>
            <span className="sps-chip sky store-pixel-float">
              <PixelCrown /> Champion
            </span>
            <span className="sps-chip gold store-pixel-float">
              <PixelStarCrown /> Aloo VIP
            </span>
            <span className="sps-chip emerald store-pixel-float">
              <PixelKey /> Crates
            </span>
          </div>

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
                  <div className="rank-top-beam" aria-hidden="true" />
                  {rank.featured && (
                    <Badge variant="gold" className="rank-popular-ribbon">
                      <PixelSpark /> Best Value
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
                          <span className="rank-perk-icon">{PERK_ICON_MAP[perk.iconKey]}</span>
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
                        Buy {rank.name} — ₹{rank.price}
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
                    <div className="key-top-beam" aria-hidden="true" />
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
                        ref={(el) => {
                          keyCtaRefs.current[keyTier.id] = el;
                        }}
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
                <CardTitle>Store Questions &amp; Delivery Info</CardTitle>
                <CardDescription>Everything you need to know before ordering</CardDescription>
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
      </div>

      <Footer />
    </div>
  );
};

export default Store;

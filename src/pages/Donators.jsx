import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import '../styles/LandingTheme.css';
import '../styles/Donators.css';
import Footer from '../components/Footer';
import {
  MdFavorite,
  MdWorkspacePremium,
  MdShoppingBag,
  MdSearch,
  MdCheckCircle,
  MdOpenInNew,
  MdStar,
  MdEmojiEvents,
  MdCardMembership,
  MdVolunteerActivism,
  MdTrendingUp,
  MdFlag,
  MdDiamond,
  MdDns,
  MdBolt,
  MdCelebration,
  MdRocketLaunch,
  MdClose,
} from 'react-icons/md';
import { getAvatarUrl } from '../utils/api';
import {
  DONATION_GOAL,
  DONATORS,
  GOAL_MILESTONES,
  getRecentDonations,
} from '../data/donatorsData';
import RecentDonations from '../components/RecentDonations';
import {
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  Tabs,
  TabsList,
  TabsTrigger,
  Input,
} from '../components/ui';
import {
  PixelCrown,
  PixelStarCrown,
  PixelCoin,
  PixelGem,
  PixelSpark,
} from '../components/ui/PixelIcons';

gsap.registerPlugin(ScrollTrigger);

const MILESTONE_ICONS = {
  dns: <MdDns />,
  bolt: <MdBolt />,
  party: <MdCelebration />,
  rocket: <MdRocketLaunch />,
};

const safeAvatar = (username) => getAvatarUrl((username || 'Steve').replace(/^\.+/, '') || 'Steve');

const Donators = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [tierFilter, setTierFilter] = useState('all');

  const totalRaised = DONATORS.reduce(
    (sum, d) => sum + d.purchases.reduce((s, p) => s + p.amount, 0),
    0,
  );
  const totalDonators = DONATORS.length;
  const totalItems = DONATORS.reduce((sum, d) => sum + d.purchases.length, 0);
  const goalPercent = Math.min((totalRaised / DONATION_GOAL) * 100, 100);
  const roundedPercent = Math.round(goalPercent);
  const goalRemaining = Math.max(DONATION_GOAL - totalRaised, 0);

  const [animRaised, setAnimRaised] = useState(0);
  const [animPercent, setAnimPercent] = useState(0);

  const pageRef = useRef(null);
  const progressBarRef = useRef(null);
  const goalMeterRef = useRef(null);
  const bgGridRef = useRef(null);
  const tableBodyRef = useRef(null);
  const isFirstFilterRender = useRef(true);

  const sortedDonators = [...DONATORS]
    .map((d) => ({
      ...d,
      totalAmount: d.purchases.reduce((s, p) => s + p.amount, 0),
    }))
    .sort((a, b) => b.totalAmount - a.totalAmount);

  const topThree = sortedDonators.slice(0, 3);
  const topDonator = sortedDonators[0];
  const recentDonations = getRecentDonations(DONATORS, 3);

  const filteredDonators = sortedDonators.filter((d) => {
    const matchesTier = tierFilter === 'all' || d.tier === tierFilter;
    const term = searchTerm.toLowerCase().trim();
    const matchesSearch =
      !term ||
      d.username.toLowerCase().includes(term) ||
      d.purchases.some((p) => p.item.toLowerCase().includes(term)) ||
      d.tier.toLowerCase().includes(term);
    return matchesTier && matchesSearch;
  });

  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion) {
      return undefined;
    }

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

      if (bgGridRef.current) {
        gsap.to(bgGridRef.current, {
          yPercent: -8,
          ease: 'none',
          force3D: true,
          scrollTrigger: {
            trigger: pageRef.current,
            start: 'top top',
            end: 'bottom bottom',
            scrub: 0.8,
          },
        });
      }

      const heroTl = gsap.timeline({
        defaults: { ease: 'power3.out', force3D: true },
      });

      heroTl
        .from('.donators-hero-badges > *', {
          y: 10,
          opacity: 0,
          duration: 0.34,
          stagger: 0.05,
          clearProps: 'transform,opacity',
        })
        .from(
          ['.donators-title', '.donators-sub'],
          {
            y: 16,
            opacity: 0,
            duration: 0.42,
            stagger: 0.06,
            clearProps: 'transform,opacity',
          },
          '-=0.2',
        )
        .from(
          '.goal-showcase',
          {
            y: 22,
            opacity: 0,
            duration: 0.48,
            clearProps: 'transform,opacity',
          },
          '-=0.22',
        );

      if (goalMeterRef.current) {
        gsap.fromTo(
          goalMeterRef.current,
          { scaleX: 0 },
          {
            scaleX: Math.max(goalPercent / 100, 0.02),
            duration: 1.15,
            ease: 'power3.out',
            force3D: true,
          },
        );
      }

      const counterState = { raised: 0, pct: 0 };
      gsap.to(counterState, {
        raised: totalRaised,
        pct: roundedPercent,
        duration: 1.25,
        ease: 'power3.out',
        onUpdate: () => {
          setAnimRaised(Math.round(counterState.raised));
          setAnimPercent(Math.round(counterState.pct));
        },
      });

      if (document.querySelector('.goal-milestones-rail')) {
        gsap.from('.milestone-card', {
          y: 18,
          opacity: 0,
          duration: 0.42,
          stagger: 0.07,
          ease: 'power2.out',
          force3D: true,
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: '.goal-milestones-rail',
            start: 'top 92%',
            once: true,
          },
        });
      }

      if (document.querySelector('.donators-kpi-strip')) {
        gsap.from('.donators-kpi-cell', {
          y: 16,
          opacity: 0,
          duration: 0.4,
          stagger: 0.06,
          ease: 'power2.out',
          force3D: true,
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: '.donators-kpi-strip',
            start: 'top 92%',
            once: true,
          },
        });
      }

      if (document.querySelector('.donators-podium-grid')) {
        gsap.from('.podium-card', {
          y: 28,
          scale: 0.96,
          opacity: 0,
          duration: 0.52,
          stagger: 0.09,
          ease: 'power3.out',
          force3D: true,
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: '.donators-podium-grid',
            start: 'top 90%',
            once: true,
          },
        });
      }

      gsap.utils
        .toArray(['.donators-list-card', '.donators-cta-card'])
        .forEach((sectionEl) => {
          gsap.from(sectionEl, {
            y: 22,
            opacity: 0,
            duration: 0.46,
            ease: 'power2.out',
            force3D: true,
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: sectionEl,
              start: 'top 92%',
              once: true,
            },
          });
        });

      ScrollTrigger.refresh();
    }, pageRef);

    return () => ctx.revert();
  }, [totalRaised, roundedPercent, goalPercent]);

  useEffect(() => {
    if (isFirstFilterRender.current) {
      isFirstFilterRender.current = false;
      return;
    }
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !tableBodyRef.current) {
      return;
    }

    const rows = tableBodyRef.current.querySelectorAll('.donator-table-row');
    if (!rows.length) return;

    gsap.fromTo(
      rows,
      { y: 10, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.24,
        stagger: 0.025,
        ease: 'power2.out',
        force3D: true,
        clearProps: 'transform,opacity',
      },
    );
  }, [tierFilter, searchTerm]);

  const displayedRaised = animRaised || totalRaised;
  const displayedPercent = animPercent || roundedPercent;

  return (
    <div className="landing-root donators-page" ref={pageRef}>
      <div className="donators-scroll-track" aria-hidden="true">
        <div className="donators-scroll-bar" ref={progressBarRef} />
      </div>

      <div className="donators-bg-stage" aria-hidden="true">
        <div className="donators-bg-grid" ref={bgGridRef} />
        <div className="donators-bg-horizon" />
      </div>

      <div className="donators-container">
        {/* ════════ HERO HEADER ════════ */}
        <header className="donators-header">
          <div className="donators-hero-badges">
            <Badge variant="gold">
              <MdVolunteerActivism /> Wall of Fame · Official Patrons
            </Badge>
            <Badge variant="live">
              <MdFavorite /> {totalDonators} Active Supporters
            </Badge>
            <Badge variant="blue">
              <PixelCoin /> 100% Reinvested in AlooSMP
            </Badge>
          </div>

          <h1 className="donators-title">
            Server Donators
          </h1>

          <p className="donators-sub">
            Honoring the players powering <strong>AlooSMP</strong>. Every rank and crate key
            contribution funds 24/7 low-ping India hardware, DDoS protection, and community events.
          </p>
        </header>

        {/* ════════ MONTHLY SERVER GOAL (REDESIGNED) ════════ */}
        <section className="goal-showcase" aria-label="Monthly Server Funding Goal">
          <div className="goal-split">
            <div className="goal-left-panel">
              <div className="goal-eyebrow-row">
                <span className="goal-live-pill">
                  <MdFlag /> Monthly Infrastructure Target
                </span>
                <span className="goal-pct-pill smp-mono">{displayedPercent}% Funded</span>
              </div>

              <h2 className="goal-heading">Monthly Server Goal</h2>
              <p className="goal-lead">
                Every rank and key bundle goes directly toward 24/7 Mumbai hosting, DDoS protection,
                and community crate events.
              </p>

              <div className="goal-amount-hero">
                <span className="goal-raised smp-mono">
                  ₹{displayedRaised.toLocaleString('en-IN')}
                </span>
                <span className="goal-target smp-mono">
                  of ₹{DONATION_GOAL.toLocaleString('en-IN')} goal
                </span>
              </div>

              <div className="goal-meter-wrap">
                <div
                  className="goal-meter-track"
                  role="progressbar"
                  aria-valuenow={Math.round(totalRaised)}
                  aria-valuemin={0}
                  aria-valuemax={DONATION_GOAL}
                  aria-label="Monthly Server Goal Progress"
                >
                  <div
                    className="goal-meter-fill"
                    ref={goalMeterRef}
                    style={{ transform: `scaleX(${Math.max(goalPercent / 100, 0.02)})` }}
                  />
                </div>
                <div className="goal-ticks-row smp-mono">
                  <span>0%</span>
                  <span>25%</span>
                  <span>50%</span>
                  <span>75%</span>
                  <span>100%</span>
                </div>
              </div>
            </div>

            <div className="goal-right-panel">
              <div className="goal-telemetry-list">
                <div className="goal-telemetry-row">
                  <span className="gt-label">
                    <MdTrendingUp /> Progress Reached
                  </span>
                  <strong className="gt-value emerald smp-mono">{displayedPercent}%</strong>
                </div>
                <div className="goal-telemetry-row">
                  <span className="gt-label">
                    <MdDiamond /> Remaining Target
                  </span>
                  <strong className="gt-value amber smp-mono">
                    ₹{goalRemaining.toLocaleString('en-IN')}
                  </strong>
                </div>
                <div className="goal-telemetry-row">
                  <span className="gt-label">
                    <MdFavorite /> Active Patrons
                  </span>
                  <strong className="gt-value sky smp-mono">{totalDonators}</strong>
                </div>
              </div>

              <div className="goal-cta-stack">
                <a
                  href="https://discord.gg/Ecf6UJq8MR"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="goal-btn-primary"
                >
                  <MdBolt /> Boost Server Goal <MdOpenInNew />
                </a>
                <Link to="/store" className="goal-btn-secondary">
                  <MdShoppingBag /> Browse Store Ranks
                </Link>
              </div>
            </div>
          </div>

          <div className="goal-milestones-rail">
            {GOAL_MILESTONES.map((m, idx, arr) => {
              const reached = goalPercent >= m.pct;
              const isNext = !reached && (idx === 0 || goalPercent >= arr[idx - 1].pct);

              return (
                <div
                  key={m.pct}
                  className={`milestone-card ${reached ? 'reached' : ''} ${isNext ? 'next-target' : ''}`}
                >
                  <div className="milestone-top">
                    <div className="milestone-icon-box">{MILESTONE_ICONS[m.iconKey]}</div>
                    {reached ? (
                      <Badge variant="live">
                        <MdCheckCircle /> Unlocked
                      </Badge>
                    ) : isNext ? (
                      <Badge variant="gold">Next Target</Badge>
                    ) : (
                      <Badge variant="outline">{m.pct}%</Badge>
                    )}
                  </div>
                  <span className="milestone-pct smp-mono">{m.pct}% Milestone</span>
                  <div className="milestone-name">{m.title}</div>
                  <p className="milestone-desc">{m.desc}</p>
                </div>
              );
            })}
          </div>
        </section>

        {/* ════════ LAST 3 DONATIONS (DYNAMIC) ════════ */}
        <RecentDonations donations={recentDonations} />

        {/* ════════ ARCHITECTURAL KPI STRIP ════════ */}
        <div className="donators-kpi-strip" aria-label="Donation Summary Metrics">
          <div className="donators-kpi-cell stat-raised">
            <div className="donators-stat-icon gold">
              <MdWorkspacePremium />
            </div>
            <div>
              <span className="donators-stat-value smp-mono">₹{totalRaised.toLocaleString('en-IN')}</span>
              <span className="donators-stat-label">Total Raised</span>
            </div>
          </div>

          <div className="donators-kpi-cell stat-donators">
            <div className="donators-stat-icon green">
              <MdFavorite />
            </div>
            <div>
              <span className="donators-stat-value smp-mono">{totalDonators}</span>
              <span className="donators-stat-label">Total Patrons</span>
            </div>
          </div>

          <div className="donators-kpi-cell stat-items">
            <div className="donators-stat-icon sky">
              <MdShoppingBag />
            </div>
            <div>
              <span className="donators-stat-value smp-mono">{totalItems}</span>
              <span className="donators-stat-label">Items Purchased</span>
            </div>
          </div>

          <div className="donators-kpi-cell stat-top">
            <div className="donators-stat-icon violet">
              <MdEmojiEvents />
            </div>
            <div className="dsc-top-info">
              <Link to={`/profile/${topDonator?.username}`} className="stat-top-link">
                {topDonator?.username}
              </Link>
              <span className="donators-stat-label">
                #1 Patron (₹{topDonator?.totalAmount})
              </span>
            </div>
          </div>
        </div>

        {/* ════════ TOP 3 PODIUM SHOWCASE ════════ */}
        <section className="donators-podium-section">
          <div className="donators-sec-head">
            <div>
              <Badge variant="gold">
                <PixelStarCrown /> Top Contributors
              </Badge>
              <h2>
                Hall of Fame <span>Podium</span>
              </h2>
            </div>
            <span className="donators-sec-hint">Highest cumulative contributions</span>
          </div>

          <div className="donators-podium-grid">
            {topThree.map((donator, idx) => {
              const rankMeta =
                idx === 0
                  ? { label: '#1 Champion', tone: 'gold', icon: <PixelStarCrown /> }
                  : idx === 1
                    ? { label: '#2 Patron', tone: 'sky', icon: <PixelCrown /> }
                    : { label: '#3 Patron', tone: 'rose', icon: <PixelGem /> };

              return (
                <Card
                  key={donator.id}
                  interactive
                  className={`podium-card podium-rank-${idx + 1}`}
                >
                  <div className="podium-top-beam" aria-hidden="true" />
                  <CardContent className="podium-body">
                    <div className="podium-top-row">
                      <Badge variant={idx === 0 ? 'gold' : idx === 1 ? 'blue' : 'outline'}>
                        {rankMeta.icon} {rankMeta.label}
                      </Badge>
                      <span className="podium-badge-text">{donator.badge}</span>
                    </div>

                    <div className="podium-player-row">
                      <Link to={`/profile/${donator.username}`} className="podium-avatar-link">
                        <img
                          src={safeAvatar(donator.username)}
                          alt={donator.username}
                          className="podium-avatar"
                        />
                      </Link>
                      <div>
                        <Link to={`/profile/${donator.username}`} className="podium-player-name">
                          {donator.username}
                        </Link>
                        <span className="podium-tier">{donator.tier}</span>
                      </div>
                    </div>

                    <div className="podium-purchases">
                      {donator.purchases.map((p, i) => (
                        <div key={`${p.item}-${i}`} className="podium-purchase-row">
                          <span>{p.item}</span>
                          <span className="smp-mono">₹{p.amount}</span>
                        </div>
                      ))}
                    </div>

                    <div className="podium-footer">
                      <div>
                        <span className="pf-label">Total Contributed</span>
                        <div className="pf-amount smp-mono">₹{donator.totalAmount}</div>
                      </div>
                      <Button asChild variant={idx === 0 ? 'gold' : 'secondary'} size="sm">
                        <Link to={`/profile/${donator.username}`}>
                          Profile <MdOpenInNew />
                        </Link>
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </section>

        {/* ════════ SEARCHABLE FULL PATRON LEDGER ════════ */}
        <Card className="donators-list-card">
          <CardHeader className="dlc-header">
            <div className="dlc-title-wrap">
              <MdCardMembership className="dlc-icon" />
              <div>
                <CardTitle>All Supporters &amp; Purchases ({filteredDonators.length})</CardTitle>
                <CardDescription>Search by Minecraft IGN, rank, or crate key bundle</CardDescription>
              </div>
            </div>

            <div className="dlc-controls">
              <Tabs value={tierFilter} onValueChange={setTierFilter}>
                <TabsList>
                  <TabsTrigger value="all">All ({sortedDonators.length})</TabsTrigger>
                  <TabsTrigger value="Aloo Supporter">Aloo Rank</TabsTrigger>
                  <TabsTrigger value="Supporter">Supporters</TabsTrigger>
                </TabsList>
              </Tabs>

              <div className="donators-search-wrap">
                <MdSearch className="dsw-icon" />
                <Input
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Search player or item..."
                  className="dsw-input"
                  aria-label="Search donators"
                />
                {searchTerm && (
                  <button
                    type="button"
                    className="dsw-clear"
                    onClick={() => setSearchTerm('')}
                    aria-label="Clear search"
                  >
                    <MdClose />
                  </button>
                )}
              </div>
            </div>
          </CardHeader>

          <CardContent className="dlc-body">
            <div className="donators-table-wrapper">
              <table className="donators-table">
                <thead>
                  <tr>
                    <th>Rank</th>
                    <th>Player</th>
                    <th>Tier</th>
                    <th>Purchased Items</th>
                    <th>Total</th>
                    <th>Profile</th>
                  </tr>
                </thead>
                <tbody ref={tableBodyRef}>
                  {filteredDonators.length > 0 ? (
                    filteredDonators.map((d, index) => (
                      <tr key={d.id} className="donator-table-row">
                        <td className="col-rank smp-mono">
                          <span className={`rank-num ${index < 3 ? `top-${index + 1}` : ''}`}>
                            {index === 0 ? '🥇' : index === 1 ? '🥈' : index === 2 ? '🥉' : `#${index + 1}`}
                          </span>
                        </td>

                        <td className="col-player">
                          <Link to={`/profile/${d.username}`} className="player-cell-link">
                            <img
                              src={safeAvatar(d.username)}
                              alt={d.username}
                              className="player-avatar-img"
                            />
                            <span className="player-ign">{d.username}</span>
                          </Link>
                        </td>

                        <td className="col-tier">
                          <Badge variant={d.tier === 'Aloo Supporter' ? 'gold' : 'blue'}>
                            <MdStar /> {d.tier}
                          </Badge>
                        </td>

                        <td className="col-items">
                          <div className="items-tags-group">
                            {d.purchases.map((p, i) => (
                              <span key={`${p.item}-${i}`} className="purchase-item-chip">
                                {p.item} · <strong className="smp-mono">₹{p.amount}</strong>
                              </span>
                            ))}
                          </div>
                        </td>

                        <td className="col-amount">
                          <span className="amount-pill smp-mono">₹{d.totalAmount}</span>
                        </td>

                        <td className="col-action">
                          <Button asChild variant="outline" size="sm">
                            <Link to={`/profile/${d.username}`}>
                              View <MdOpenInNew />
                            </Link>
                          </Button>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="6" className="no-donators-found">
                        No donators found matching &ldquo;{searchTerm}&rdquo;.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>

        {/* ════════ STORE CTA BANNER ════════ */}
        <Card className="donators-cta-card">
          <CardContent className="donators-cta-body">
            <div className="cta-content">
              <div className="cta-icon-box">
                <PixelSpark />
              </div>
              <div>
                <h3>Want to Support AlooSMP &amp; Join the Wall of Fame?</h3>
                <p>
                  Grab VIP Ranks, Crate Keys, and custom perks from our official Store.
                </p>
              </div>
            </div>
            <Button asChild variant="gold" size="lg">
              <Link to="/store">
                <MdShoppingBag /> Visit Ranks &amp; Store
              </Link>
            </Button>
          </CardContent>
        </Card>
      </div>

      <Footer />
    </div>
  );
};

export default Donators;

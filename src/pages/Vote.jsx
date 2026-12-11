import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import '../styles/LandingTheme.css';
import '../styles/Vote.css';
import Footer from '../components/Footer';
import voteCharImg from '../assets/vote-character.png';
import voteProImg from '../assets/vote-pro-character.png';
import {
  MdHowToVote,
  MdOpenInNew,
  MdContentCopy,
  MdCheckCircle,
  MdStar,
  MdCardGiftcard,
  MdStorefront,
  MdLeaderboard,
  MdHelpOutline,
  MdWorkspacePremium,
  MdDiamond,
  MdKey,
  MdAttachMoney,
  MdBolt,
  MdArrowForward,
  MdCampaign,
  MdRocketLaunch,
  MdDns,
  MdComputer,
  MdPhoneAndroid,
  MdRestartAlt,
  MdPeople,
  MdDoneAll,
} from 'react-icons/md';
import { fetchPlayers, getAvatarUrl } from '../utils/api';
import {
  ACTIVE_AD,
  VOTE_LINKS,
  VOTE_MAINTENANCE,
  TOP_VOTERS,
  VOTE_FAQS,
} from '../data/voteData';
import VoteMaintenance from '../components/VoteMaintenance';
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
  TabsContent,
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
  Progress,
  Input,
} from '../components/ui';

const VOTE_REWARDS = [
  { icon: <MdAttachMoney />, label: '5k Server Money', desc: 'Instant in-game cash deposited per vote' },
  { icon: <MdKey />, label: '1x Vote Crate Key', desc: 'Open vote crates at spawn for rare loot' },
  { icon: <MdBolt />, label: '+250 Level XP', desc: 'Level up faster & unlock server perks' },
  { icon: <MdDiamond />, label: 'Rank Voucher Chance', desc: 'Bonus rare drop roll for active voters' },
];

const SERVER_HOST = 'play.aloosmp.fun';
const JAVA_PORT = '19140';
const BEDROCK_PORT = '19132';

gsap.registerPlugin(ScrollTrigger);

const Vote = () => {
  const pageRef = useRef(null);
  const trackerRef = useRef(null);
  const voteGridRef = useRef(null);
  const isFirstFilterRender = useRef(true);

  const [copiedId, setCopiedId] = useState(null);
  const [promoCopied, setPromoCopied] = useState(false);
  const [ignCopied, setIgnCopied] = useState(false);
  const [ipCopied, setIpCopied] = useState('');
  const [toastMessage, setToastMessage] = useState('');
  const [showToast, setShowToast] = useState(false);
  const [filterTab, setFilterTab] = useState('all');
  const [onlineCount, setOnlineCount] = useState(38);

  const [username, setUsername] = useState(() => {
    try {
      return localStorage.getItem('aloosmp_vote_ign') || '';
    } catch {
      return '';
    }
  });

  const [edition, setEdition] = useState(() => {
    try {
      const saved = localStorage.getItem('aloosmp_vote_edition');
      return saved === 'bedrock' ? 'bedrock' : 'java';
    } catch {
      return 'java';
    }
  });

  const [votedMap, setVotedMap] = useState(() => {
    try {
      return JSON.parse(sessionStorage.getItem('aloosmp_voted_map') || '{}');
    } catch {
      return {};
    }
  });

  useEffect(() => {
    let mounted = true;
    fetchPlayers(200)
      .then((players) => {
        if (!mounted) return;
        const count = players.filter((p) => p.is_online).length;
        if (count > 0) setOnlineCount(count);
      })
      .catch(() => {});
    return () => {
      mounted = false;
    };
  }, []);

  useEffect(() => {
    if (VOTE_MAINTENANCE.enabled || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return undefined;
    }

    const ctx = gsap.context(() => {
      const heroTl = gsap.timeline({
        defaults: { ease: 'power3.out', force3D: true },
      });

      heroTl
        .from('.vhb-badges > *', {
          y: 12,
          opacity: 0,
          duration: 0.36,
          stagger: 0.05,
          clearProps: 'transform,opacity',
        })
        .from(
          ['.vote-title', '.vote-desc', '.vote-ign-prep-card'],
          {
            y: 16,
            opacity: 0,
            duration: 0.42,
            stagger: 0.06,
            clearProps: 'transform,opacity',
          },
          '-=0.22',
        )
        .from(
          ['.vhb-character-stage', '.vhb-tracker-card'],
          {
            y: 18,
            scale: 0.97,
            opacity: 0,
            duration: 0.48,
            stagger: 0.08,
            clearProps: 'transform,opacity',
          },
          '-=0.35',
        );

      gsap.to('.vhb-char-img', {
        y: -7,
        duration: 2.6,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        force3D: true,
      });

      gsap.to('.vpro-char-img', {
        y: -5,
        duration: 2.8,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        force3D: true,
      });

      gsap.utils
        .toArray(['.vote-partner-card', '.vote-hub-card', '.vote-rewards-section', '.vote-sidebar-card'])
        .forEach((sectionEl) => {
          gsap.from(sectionEl, {
            y: 18,
            opacity: 0.25,
            duration: 0.42,
            ease: 'power2.out',
            force3D: true,
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: sectionEl,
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
    if (isFirstFilterRender.current) {
      isFirstFilterRender.current = false;
      return;
    }
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !voteGridRef.current) {
      return;
    }

    const cards = voteGridRef.current.querySelectorAll('.vote-site-card');
    if (!cards.length) return;

    gsap.fromTo(
      cards,
      { y: 12, scale: 0.985, opacity: 0 },
      {
        y: 0,
        scale: 1,
        opacity: 1,
        duration: 0.28,
        stagger: 0.022,
        ease: 'power2.out',
        force3D: true,
        clearProps: 'transform,opacity',
      },
    );
  }, [filterTab]);

  const triggerToast = (msg) => {
    setToastMessage(msg);
    setShowToast(true);
    setTimeout(() => setShowToast(false), 2600);
  };

  const handleUsernameChange = (e) => {
    const val = e.target.value;
    setUsername(val);
    try {
      localStorage.setItem('aloosmp_vote_ign', val);
    } catch {
      // ignore storage errors
    }
  };

  const handleEditionChange = (nextEdition) => {
    setEdition(nextEdition);
    try {
      localStorage.setItem('aloosmp_vote_edition', nextEdition);
    } catch {
      // ignore storage errors
    }
  };

  const trimmedName = username.trim().replace(/\s+/g, '_');
  const bareName = trimmedName.replace(/^\.+/, '');
  const formattedIgn = trimmedName
    ? edition === 'bedrock'
      ? `.${bareName}`
      : bareName
    : edition === 'bedrock'
      ? '.YourGamertag'
      : 'YourUsername';
  const avatarLookup = bareName || 'Steve';

  const handleCopyIgn = () => {
    const valueToCopy = trimmedName ? formattedIgn : '';
    if (!valueToCopy) {
      triggerToast('Enter your Minecraft username first!');
      return;
    }
    navigator.clipboard.writeText(valueToCopy);
    setIgnCopied(true);
    triggerToast(`Copied "${valueToCopy}" — paste it into each vote site!`);
    setTimeout(() => setIgnCopied(false), 2400);
  };

  const handleCopyServerIp = (label, value) => {
    navigator.clipboard.writeText(value);
    setIpCopied(label);
    triggerToast(`Copied ${label}: ${value}`);
    setTimeout(() => setIpCopied(''), 2400);
  };

  const handleCopyLink = (url, id) => {
    navigator.clipboard.writeText(url);
    setCopiedId(id);
    triggerToast('Vote link copied to clipboard!');
    setTimeout(() => setCopiedId(null), 2400);
  };

  const handleCopyPromoCode = () => {
    if (!ACTIVE_AD.promoCode) return;
    navigator.clipboard.writeText(ACTIVE_AD.promoCode);
    setPromoCopied(true);
    triggerToast(`Code ${ACTIVE_AD.promoCode} copied! ${ACTIVE_AD.offerHeadline}`);
    setTimeout(() => setPromoCopied(false), 2400);
  };

  const handleVoteClick = (id) => {
    const updated = { ...votedMap, [id]: true };
    setVotedMap(updated);
    try {
      sessionStorage.setItem('aloosmp_voted_map', JSON.stringify(updated));
    } catch {
      // ignore
    }
    if (trackerRef.current && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      gsap.fromTo(
        trackerRef.current,
        { scale: 0.98 },
        { scale: 1, duration: 0.34, ease: 'back.out(2)', force3D: true, clearProps: 'transform' },
      );
    }
  };

  const handleResetProgress = () => {
    setVotedMap({});
    setFilterTab('all');
    try {
      sessionStorage.removeItem('aloosmp_voted_map');
    } catch {
      // ignore
    }
    triggerToast('Session vote checkmarks cleared.');
  };

  const votedCount = VOTE_LINKS.filter((link) => Boolean(votedMap[link.id])).length;
  const remainingCount = VOTE_LINKS.length - votedCount;
  const progressPct = Math.round((votedCount / VOTE_LINKS.length) * 100);
  const earnedCashK = votedCount * 5;
  const earnedXp = votedCount * 250;

  const filteredLinks = VOTE_LINKS.filter((link) => {
    if (filterTab === 'remaining') return !votedMap[link.id];
    if (filterTab === 'voted') return Boolean(votedMap[link.id]);
    return true;
  });

  if (VOTE_MAINTENANCE.enabled) {
    return <VoteMaintenance config={VOTE_MAINTENANCE} onlineCount={onlineCount} />;
  }

  return (
    <div ref={pageRef} className="landing-root vote-page">
      <div className="vote-ambient-bg" aria-hidden="true" />

      <div className="vote-inner">
        {/* ════════ COMMAND HERO + IGN PREP + LIVE TRACKER ════════ */}
        <section className="vote-hero-card">
          <div className="vhb-left">
            <div className="vhb-badges">
              <Badge variant="gold">
                <MdStar /> Vote &amp; Earn Daily
              </Badge>
              <Badge variant="live">
                <span className="vhb-live-dot" />
                {onlineCount} Online Now
              </Badge>
              <Badge variant="blue">
                <MdDns /> Bedrock {BEDROCK_PORT} (Main) · Java {JAVA_PORT}
              </Badge>
            </div>

            <h1 className="vote-title">
              Vote for <span>AlooSMP</span> &amp; Claim Daily Crate Keys
            </h1>

            <p className="vote-desc">
              Complete all <strong className="smp-mono">{VOTE_LINKS.length}</strong> verified vote sites
              every day to unlock <strong className="vote-gold-text">55k Cash</strong>,{' '}
              <strong className="vote-gold-text">11 Vote Keys</strong>, and{' '}
              <strong className="vote-sky-text">+2,750 Level XP</strong> — credited automatically
              in-game within 60 seconds.
            </p>

            {/* Interactive IGN & Edition Prep Box */}
            <Card className="vote-ign-prep-card">
              <CardContent className="vote-ign-prep-body">
                <div className="vip-top-row">
                  <div className="vip-identity">
                    <img
                      src={getAvatarUrl(avatarLookup)}
                      alt={avatarLookup}
                      className="vip-avatar"
                    />
                    <div>
                      <span className="vip-label">Step 1 · Prepare Your Username</span>
                      <div className="vip-formatted-row">
                        <code className="vip-formatted-code smp-mono">{formattedIgn}</code>
                        {edition === 'bedrock' && (
                          <Badge variant="blue">Bedrock Dot Format</Badge>
                        )}
                      </div>
                    </div>
                  </div>

                  <Tabs value={edition} onValueChange={handleEditionChange} className="vip-edition-tabs">
                    <TabsList>
                      <TabsTrigger value="java">
                        <MdComputer /> Java
                      </TabsTrigger>
                      <TabsTrigger value="bedrock">
                        <MdPhoneAndroid /> Bedrock
                      </TabsTrigger>
                    </TabsList>
                  </Tabs>
                </div>

                <div className="vip-input-row">
                  <Input
                    value={username}
                    onChange={handleUsernameChange}
                    placeholder={edition === 'bedrock' ? 'Enter Xbox / Bedrock Gamertag' : 'Enter Java Minecraft username'}
                    aria-label="Minecraft username"
                  />
                  <Button
                    type="button"
                    variant={ignCopied ? 'gold' : 'primary'}
                    onClick={handleCopyIgn}
                    className="vip-copy-btn"
                  >
                    {ignCopied ? <MdCheckCircle /> : <MdContentCopy />}
                    {ignCopied ? 'Copied!' : 'Copy IGN'}
                  </Button>
                </div>

                <p className="vip-helper-text">
                  Offline when voting? Join anytime and run <code>/vote claim</code> in chat to collect all pending keys.
                </p>
              </CardContent>
            </Card>
          </div>

          <div className="vhb-right">
            <div className="vhb-character-stage">
              <div className="vhb-halo" aria-hidden="true" />
              <img
                src={voteCharImg}
                alt="AlooSMP Vote Champion"
                className="vhb-char-img"
              />
            </div>

            <div ref={trackerRef}>
              <Card className="vhb-tracker-card">
              <CardContent className="vhb-tracker-body">
                <div className="vtc-head">
                  <div className="vtc-title-wrap">
                    <MdHowToVote className="vtc-icon" />
                    <div>
                      <span className="vtc-label">Daily Sweep Progress</span>
                      <div className="vtc-count smp-mono">
                        {votedCount} <span>/ {VOTE_LINKS.length} sites</span>
                      </div>
                    </div>
                  </div>
                  <Badge variant={votedCount === VOTE_LINKS.length ? 'live' : 'gold'}>
                    {progressPct}%
                  </Badge>
                </div>

                <Progress value={votedCount} max={VOTE_LINKS.length} />

                <div className="vtc-earnings">
                  <div className="vtc-earn-pill">
                    <MdAttachMoney />
                    <span className="smp-mono">{earnedCashK}k / 55k Cash</span>
                  </div>
                  <div className="vtc-earn-pill">
                    <MdKey />
                    <span className="smp-mono">{votedCount} / 11 Keys</span>
                  </div>
                  <div className="vtc-earn-pill">
                    <MdBolt />
                    <span className="smp-mono">+{earnedXp} XP</span>
                  </div>
                </div>
              </CardContent>
            </Card>
            </div>
          </div>
        </section>

        {/* ════════ MAIN WORKSPACE (Vote Links + Sticky Sidebar) ════════ */}
        <div className="vote-layout">
          <div className="vote-main-col">
            {/* Compact Partner / Sponsor Banner */}
            {ACTIVE_AD.enabled && ACTIVE_AD.mediaSrc ? (
              <Card className="vote-partner-card">
                <CardContent className="vote-partner-grid">
                  <Link
                    to="/hosting"
                    className="vpc-media-link"
                    title="Explore PrimeNode Game Hosting plans"
                  >
                    {ACTIVE_AD.showBadge && (
                      <span className="vpc-badge">
                        <MdCampaign /> Partner
                      </span>
                    )}
                    {ACTIVE_AD.mediaType === 'video' ? (
                      <video
                        src={ACTIVE_AD.mediaSrc}
                        autoPlay
                        loop
                        muted
                        playsInline
                        className="vpc-media"
                      />
                    ) : (
                      <img
                        src={ACTIVE_AD.mediaSrc}
                        alt={ACTIVE_AD.altText || 'Sponsored Partner Banner'}
                        className="vpc-media"
                        loading="lazy"
                      />
                    )}
                    <span className="vpc-hover-pill">
                      View Plans <MdArrowForward />
                    </span>
                  </Link>

                  <div className="vpc-details">
                    <div className="vpc-pills">
                      <Badge variant="gold">
                        <MdBolt /> {ACTIVE_AD.offerHeadline}
                      </Badge>
                      <Badge variant="outline">
                        <MdDns /> From ₹20/GB · DDoS Shield
                      </Badge>
                    </div>
                    <h3 className="vpc-title">
                      Host Lag-Free Servers with <span>{ACTIVE_AD.partnerName}</span>
                    </h3>
                    <p className="vpc-bonus">
                      <MdCardGiftcard /> Join PrimeNode Discord for{' '}
                      <strong>1 Spawner Key &amp; 1 Rare Key</strong> in AlooSMP!
                    </p>
                    <div className="vpc-actions">
                      <Button
                        type="button"
                        variant={promoCopied ? 'gold' : 'secondary'}
                        size="sm"
                        onClick={handleCopyPromoCode}
                      >
                        {promoCopied ? <MdCheckCircle /> : <MdContentCopy />}
                        Code: <span className="smp-mono">{ACTIVE_AD.promoCode}</span>
                      </Button>
                      <Button asChild variant="discord" size="sm">
                        <a
                          href={ACTIVE_AD.link || 'https://discord.gg/SDu89h9Sut'}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          Claim 10% Off <MdOpenInNew />
                        </a>
                      </Button>
                      <Button asChild variant="outline" size="sm">
                        <Link to="/hosting">
                          Hosting Plans <MdRocketLaunch />
                        </Link>
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ) : (
              <Card className="vote-ad-fallback">
                <CardContent className="vaf-content">
                  <div className="vaf-left">
                    <div className="vaf-icon">
                      <MdCampaign />
                    </div>
                    <div>
                      <Badge variant="gold">Ad Promotion · Website &amp; Discord</Badge>
                      <h3>Advertise Your Server or Brand Here</h3>
                    </div>
                  </div>
                  <Button asChild variant="gold">
                    <a
                      href="https://discord.gg/gXPwdwdB7F"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Advertise Here <MdOpenInNew />
                    </a>
                  </Button>
                </CardContent>
              </Card>
            )}

            {/* Filterable 11 Vote Sites Hub */}
            <Card className="vote-hub-card">
              <CardHeader className="vhc-header">
                <div className="vhc-header-top">
                  <div>
                    <CardTitle>Step 2 · Vote on All {VOTE_LINKS.length} Verified Server Lists</CardTitle>
                    <CardDescription>
                      Each site grants <strong>5k Money + 1x Vote Key</strong>. Click Vote Now to open the listing and mark it done.
                    </CardDescription>
                  </div>
                  {votedCount > 0 && (
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      onClick={handleResetProgress}
                    >
                      <MdRestartAlt /> Reset Checkmarks
                    </Button>
                  )}
                </div>

                <Tabs value={filterTab} onValueChange={setFilterTab} className="vhc-filter-tabs">
                  <TabsList>
                    <TabsTrigger value="all">
                      All Sites ({VOTE_LINKS.length})
                    </TabsTrigger>
                    <TabsTrigger value="remaining">
                      Remaining ({remainingCount})
                    </TabsTrigger>
                    <TabsTrigger value="voted">
                      <MdDoneAll /> Completed ({votedCount})
                    </TabsTrigger>
                  </TabsList>
                  <TabsContent value={filterTab} className="vhc-tabs-content">
                    {filteredLinks.length > 0 ? (
                      <div ref={voteGridRef} className="vote-links-grid">
                        {filteredLinks.map((link) => {
                          const isVoted = Boolean(votedMap[link.id]);
                          const isCopied = copiedId === link.id;

                          return (
                            <div
                              key={link.id}
                              className={`vote-site-card ${isVoted ? 'voted' : ''}`}
                              style={{ '--site-accent': link.badgeColor }}
                            >
                              <div className="vsite-top">
                                <div className="vsite-identity">
                                  <span className="vsite-num smp-mono">{link.number}</span>
                                  <div>
                                    <div className="vsite-name-row">
                                      <h3 className="vsite-name">{link.site}</h3>
                                      {isVoted && (
                                        <Badge variant="live">
                                          <MdCheckCircle /> Voted
                                        </Badge>
                                      )}
                                    </div>
                                    <span className="vsite-domain smp-mono">{link.domain}</span>
                                  </div>
                                </div>
                              </div>

                              <div className="vsite-reward-bar">
                                <MdCardGiftcard />
                                <span>{link.reward}</span>
                              </div>

                              <div className="vsite-actions">
                                <Button
                                  type="button"
                                  variant="outline"
                                  size="sm"
                                  onClick={() => handleCopyLink(link.url, link.id)}
                                  title="Copy vote page URL"
                                >
                                  {isCopied ? <MdCheckCircle /> : <MdContentCopy />}
                                  {isCopied ? 'Copied' : 'Copy'}
                                </Button>

                                <Button
                                  asChild
                                  variant={isVoted ? 'secondary' : 'primary'}
                                  size="sm"
                                  className="vsite-vote-cta"
                                >
                                  <a
                                    href={link.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    onClick={() => handleVoteClick(link.id)}
                                  >
                                    {isVoted ? 'Vote Again' : 'Vote Now'}
                                    <MdOpenInNew />
                                  </a>
                                </Button>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    ) : (
                      <div className="vhc-empty-state">
                        <MdCheckCircle className="vhc-empty-icon" />
                        <h4>
                          {filterTab === 'remaining'
                            ? 'All 11 vote sites completed!'
                            : 'No completed votes yet in this session'}
                        </h4>
                        <p>
                          {filterTab === 'remaining'
                            ? 'Awesome job supporting AlooSMP today. Join play.aloosmp.fun (Bedrock Port 19132 / Java Port 19140) or run /vote claim!'
                            : 'Switch to All Sites and click Vote Now on any listing above to track your daily sweep.'}
                        </p>
                        <Button type="button" variant="outline" size="sm" onClick={() => setFilterTab('all')}>
                          Show All {VOTE_LINKS.length} Sites
                        </Button>
                      </div>
                    )}
                  </TabsContent>
                </Tabs>
              </CardHeader>
            </Card>

            {/* Rewards Summary Grid */}
            <section className="vote-rewards-section">
              <div className="vrs-header">
                <div className="vrs-title-group">
                  <MdWorkspacePremium className="vrs-icon" />
                  <div>
                    <h3>Every Vote Counts · Guaranteed Rewards</h3>
                    <p>Full daily sweep across {VOTE_LINKS.length} sites = 55k Cash + 11 Vote Crate Keys + 2,750 XP</p>
                  </div>
                </div>
                <Badge variant="gold">Auto-Delivered</Badge>
              </div>

              <div className="vrs-grid">
                {VOTE_REWARDS.map((rew) => (
                  <Card interactive className="vrs-card" key={rew.label}>
                    <CardContent className="vrs-card-inner">
                      <div className="vrs-card-icon">{rew.icon}</div>
                      <div>
                        <h4 className="vrs-card-title">{rew.label}</h4>
                        <p className="vrs-card-desc">{rew.desc}</p>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </section>
          </div>

          {/* ── RIGHT STICKY SIDEBAR ── */}
          <aside className="vote-sidebar-col">
            {/* Quick Server IP Card */}
            <Card className="vote-sidebar-card vote-ip-card">
              <CardHeader className="vsc-card-head">
                <div className="vsc-title-row">
                  <MdDns className="vsc-head-icon" />
                  <CardTitle className="vsc-card-title">Claim In-Game Now</CardTitle>
                </div>
                <Badge variant="live">
                  <MdPeople /> {onlineCount} On
                </Badge>
              </CardHeader>
              <CardContent className="vsc-ip-content">
                <button
                  type="button"
                  className="vsc-ip-row"
                  onClick={() => handleCopyServerIp('Java IP', `${SERVER_HOST}:${JAVA_PORT}`)}
                >
                  <div>
                    <span className="vsc-ip-label">Java Edition</span>
                    <strong className="vsc-ip-val smp-mono">
                      {SERVER_HOST}:{JAVA_PORT}
                    </strong>
                  </div>
                  <span className="vsc-ip-copy">
                    {ipCopied === 'Java IP' ? <MdCheckCircle /> : <MdContentCopy />}
                  </span>
                </button>

                <button
                  type="button"
                  className="vsc-ip-row"
                  onClick={() => handleCopyServerIp('Bedrock IP', `${SERVER_HOST}:${BEDROCK_PORT}`)}
                >
                  <div>
                    <span className="vsc-ip-label">Bedrock / PE</span>
                    <strong className="vsc-ip-val smp-mono">
                      {SERVER_HOST} · {BEDROCK_PORT}
                    </strong>
                  </div>
                  <span className="vsc-ip-copy">
                    {ipCopied === 'Bedrock IP' ? <MdCheckCircle /> : <MdContentCopy />}
                  </span>
                </button>
              </CardContent>
            </Card>

            {/* Gold Store CTA Banner */}
            <Link to="/store" className="vote-store-cta">
              <div className="vsc-icon">
                <MdStorefront />
              </div>
              <div className="vsc-text">
                <span className="vsc-title">Buy VIP Ranks &amp; Crate Keys</span>
                <span className="vsc-sub">Instant Store Delivery · Support AlooSMP</span>
              </div>
              <MdArrowForward className="vsc-arrow" />
            </Link>

            {/* Server Leaderboard Card */}
            <Card className="vote-sidebar-card">
              <CardHeader className="vsc-card-head">
                <div className="vsc-title-row">
                  <MdLeaderboard className="vsc-head-icon" />
                  <CardTitle className="vsc-card-title">Live Server Rankings</CardTitle>
                </div>
                <Badge variant="blue">Rankings</Badge>
              </CardHeader>
              <CardContent className="vsc-lb-body">
                <p className="vsc-card-text">
                  Track Net Worth, Player Kills, and Playtime across Survival SMP.
                </p>
                <Button asChild variant="primary" size="sm" className="vsc-full-btn">
                  <Link to="/leaderboard">
                    <MdLeaderboard /> Open Live Leaderboard <MdArrowForward />
                  </Link>
                </Button>
              </CardContent>
            </Card>

            {/* Top Voters & Monthly Champion */}
            <Card className="vote-sidebar-card">
              <CardHeader className="vsc-card-head">
                <div className="vsc-title-row">
                  <MdWorkspacePremium className="vsc-head-icon gold" />
                  <CardTitle className="vsc-card-title">Monthly Voter Champion</CardTitle>
                </div>
                <Badge variant="gold">PRO Perks</Badge>
              </CardHeader>
              <CardContent className="vsc-champ-body">
                {TOP_VOTERS.length > 0 && (
                  <div className="vsc-voters-list">
                    {TOP_VOTERS.map((voter) => (
                      <div className="vsc-voter-row" key={voter.name}>
                        <span className="vsc-voter-rank smp-mono">#{voter.rank}</span>
                        <img src={getAvatarUrl(voter.name)} alt={voter.name} className="vsc-voter-avatar" />
                        <span className="vsc-voter-name">{voter.name}</span>
                        <span className="vsc-voter-badge smp-mono">{voter.votes}</span>
                      </div>
                    ))}
                  </div>
                )}

                <div className="vpro-visual">
                  <div className="vpro-halo" aria-hidden="true" />
                  <img
                    src={voteProImg}
                    alt="AlooSMP Pro Voter Champion"
                    className="vpro-char-img"
                  />
                </div>

                <p className="vpro-caption">
                  Rankings reset monthly. Vote across all {VOTE_LINKS.length} sites daily to unlock{' '}
                  <strong>exclusive Rank Vouchers</strong> &amp; bonus crate keys!
                </p>

                <Button asChild variant="gold" size="sm" className="vsc-full-btn">
                  <Link to="/store">
                    <MdDiamond /> Explore VIP Ranks
                  </Link>
                </Button>
              </CardContent>
            </Card>

            {/* Interactive Radix Accordion FAQ */}
            <Card className="vote-sidebar-card">
              <CardHeader className="vsc-card-head">
                <div className="vsc-title-row">
                  <MdHelpOutline className="vsc-head-icon" />
                  <CardTitle className="vsc-card-title">Voting Guide &amp; FAQ</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="vsc-faq-body">
                <Accordion type="single" collapsible defaultValue="freq">
                  {VOTE_FAQS.map((item) => (
                    <AccordionItem key={item.id} value={item.id}>
                      <AccordionTrigger className="vsc-faq-trigger">
                        {item.question}
                      </AccordionTrigger>
                      <AccordionContent>{item.answer}</AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </CardContent>
            </Card>
          </aside>
        </div>
      </div>

      {/* Toast Alert */}
      <div className={`vote-toast ${showToast ? 'show' : ''}`} role="status" aria-live="polite">
        <MdCheckCircle className="toast-icon" />
        <span>{toastMessage}</span>
      </div>

      <Footer />
    </div>
  );
};

export default Vote;

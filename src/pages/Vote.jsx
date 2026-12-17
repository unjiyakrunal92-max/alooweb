import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import '../styles/LandingTheme.css';
import '../styles/Vote.css';
import Footer from '../components/Footer';
import VoteClock from '../components/VoteClock';
import { voteDay } from '../utils/voteDay';
import { PixelCoin, PixelKey, PixelGem } from '../components/ui/PixelIcons';
import {
  MdHowToVote,
  MdOpenInNew,
  MdContentCopy,
  MdCheckCircle,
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
  { icon: <PixelCoin />, label: '5k Server Money', desc: 'Instant in-game cash deposited per vote' },
  { icon: <PixelKey />, label: '1x Vote Crate Key', desc: 'Open vote crates at spawn for rare loot' },
  { icon: <PixelGem />, label: 'Rank Voucher Chance', desc: 'Bonus rare drop roll for active voters' },
];

const SERVER_HOST = 'play.aloosmp.fun';
const JAVA_PORT = '19140';
const BEDROCK_PORT = '19132';


const Vote = () => {
  const trackerRef = useRef(null);

  const [copiedId, setCopiedId] = useState(null);
  const [promoCopied, setPromoCopied] = useState(false);
  const [ignCopied, setIgnCopied] = useState(false);
  const [ipCopied, setIpCopied] = useState('');
  const [toastMessage, setToastMessage] = useState('');
  const [showToast, setShowToast] = useState(false);
  const [filterTab, setFilterTab] = useState('all');
  const [onlineCount, setOnlineCount] = useState(null);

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

  const [day, setDay] = useState(() => voteDay().day);
  const [checklist, setChecklist] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('aloosmp_vote_checklist')) || {};
    } catch {
      return {};
    }
  });
  const votedMap = checklist.day === day ? checklist.opened || {} : {};

  function saveChecklist(opened) {
    const next = { day: voteDay().day, opened };
    setDay(next.day);
    setChecklist(next);
    try {
      localStorage.setItem('aloosmp_vote_checklist', JSON.stringify(next));
    } catch {
      // Keep tracking in memory when storage is blocked.
    }
  }

  useEffect(() => {
    let mounted = true;
    fetchPlayers(200)
      .then((players) => {
        if (!mounted) return;
        const count = players.filter((p) => p.is_online).length;
        setOnlineCount(count);
      })
      .catch(() => {});
    return () => {
      mounted = false;
    };
  }, []);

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

  const handleVoteClick = (id, event) => {
    const opened = voteDay().day === day ? votedMap : {};
    saveChecklist({ ...opened, [id]: true });
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const box = event.currentTarget.getBoundingClientRect();
      const burst = document.createElement('div');
      burst.className = 'vote-burst';
      burst.setAttribute('aria-hidden', 'true');
      burst.style.left = (box.left + box.width / 2) + 'px';
      burst.style.top = (box.top + box.height / 2) + 'px';
      document.body.append(burst);
      for (let i = 0; i < 32; i++) {
        const bit = document.createElement('i');
        bit.style.setProperty('--dx', (Math.random() - .5) * 320 + 'px');
        bit.style.setProperty('--dy', -(40 + Math.random() * 135) + 'px');
        burst.append(bit);
      }
      setTimeout(() => burst.remove(), 1200);
    }
    if (trackerRef.current && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      trackerRef.current.animate?.(
        [{ transform: 'scale(.99)' }, { transform: 'scale(1)' }],
        { duration: 180, easing: 'ease-out' },
      );
    }
  };

  const handleResetProgress = () => {
    saveChecklist({});
    setFilterTab('all');
    triggerToast('Daily checklist cleared.');
  };

  const votedCount = VOTE_LINKS.filter((link) => Boolean(votedMap[link.id])).length;
  const remainingCount = VOTE_LINKS.length - votedCount;
  const progressPct = Math.round((votedCount / VOTE_LINKS.length) * 100);
  const earnedCashK = votedCount * 5;

  const filteredLinks = VOTE_LINKS.filter((link) => {
    if (filterTab === 'remaining') return !votedMap[link.id];
    if (filterTab === 'voted') return Boolean(votedMap[link.id]);
    return true;
  });

  if (VOTE_MAINTENANCE.enabled) {
    return <VoteMaintenance config={VOTE_MAINTENANCE} onlineCount={onlineCount} />;
  }

  return (
    <div className="landing-root vote-page voting-open">
      <section className="loot-hero" aria-labelledby="loot-title">
        <img src="/vote-workshop.webp" alt="" fetchPriority="high" className="loot-scene" />
        <div className="loot-glints" aria-hidden="true">
          {Array.from({ length: 12 }, (_, i) => (
            <i key={i} style={{ left: (i * 37 % 100) + '%', animationDelay: -i * .57 + 's' }} />
          ))}
        </div>
        <div className="loot-copy">
          <div className="loot-label"><PixelKey /> Daily vote rewards</div>
          <h1 id="loot-title">Vote for <span>AlooSMP</span></h1>
          <p>Earn 5k cash and a crate key for every vote. Vote on all {VOTE_LINKS.length} sites for the full haul.</p>
          <div className="loot-total">
            <span><PixelCoin /> 55k cash</span>
            <span><PixelKey /> 11 vote keys</span>
          </div>
          <div className="loot-actions">
            <Button asChild size="lg">
              <a href="#vote-sites"><MdHowToVote /> Vote now <MdArrowForward /></a>
            </Button>
            <a href="#vote-setup">Set up username</a>
          </div>
        </div>
      </section>

      <div className="vote-inner">
        <section className="vote-hero-card" id="vote-setup" aria-label="Username and daily checklist">
          <div className="vhb-left">
            <Card className="vote-ign-prep-card">
              <CardContent className="vote-ign-prep-body">
                <div className="vip-top-row">
                  <div className="vip-identity">
                    <img loading="lazy" decoding="async"
                      src={getAvatarUrl(avatarLookup)}
                      alt={avatarLookup}
                      className="vip-avatar"
                    />
                    <div>
                      <span className="vip-label">Step 1 · Your Minecraft name</span>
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
            <div ref={trackerRef}>
              <Card className="vhb-tracker-card">
              <CardContent className="vhb-tracker-body">
                <div className="vtc-head">
                  <div className="vtc-title-wrap">
                    <MdHowToVote className="vtc-icon" />
                    <div>
                      <span className="vtc-label">Sites opened today</span>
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

                <small>Potential rewards from opened sites</small>
                <div className="vtc-earnings">
                  <div className="vtc-earn-pill">
                    <MdAttachMoney />
                    <span className="smp-mono">{earnedCashK}k / 55k Cash</span>
                  </div>
                  <div className="vtc-earn-pill">
                    <MdKey />
                    <span className="smp-mono">{votedCount} / 11 Keys</span>
                  </div>
                </div>
                <VoteClock onDayChange={setDay} />
              </CardContent>
            </Card>
            </div>
          </div>
        </section>

        {/* ════════ MAIN WORKSPACE (Vote Links + Sticky Sidebar) ════════ */}
        <div className="vote-layout">
          <div className="vote-main-col">
            <Card id="vote-sites" className="vote-hub-card">
              <CardHeader className="vhc-header">
                <div className="vhc-header-top">
                  <div>
                    <CardTitle>Step 2 · Choose a site</CardTitle>
                    <CardDescription>
                      Finish your vote on the site that opens. This checklist tracks visits, not confirmed votes.
                    </CardDescription>
                  </div>
                  {votedCount > 0 && (
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      onClick={handleResetProgress}
                    >
                      <MdRestartAlt /> Clear checklist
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
                      <MdDoneAll /> Opened ({votedCount})
                    </TabsTrigger>
                  </TabsList>
                  <TabsContent value={filterTab} className="vhc-tabs-content">
                    {filteredLinks.length > 0 ? (
                      <div className="vote-links-grid">
                        {filteredLinks.map((link) => {
                          const isVoted = Boolean(votedMap[link.id]);
                          const isCopied = copiedId === link.id;

                          return (
                            <div
                              key={link.id}
                              className={`vote-site-card ${isVoted ? 'voted' : ''}`}
                            >
                              <div className="vsite-top">
                                <div className="vsite-identity">

                                  <span className="vsite-num">{String(link.id).padStart(2, '0')}</span>
                                  <div>
                                    <div className="vsite-name-row">
                                      <h3 className="vsite-name">{link.site}</h3>
                                      {isVoted && (
                                        <Badge variant="live">
                                          <MdCheckCircle /> Opened
                                        </Badge>
                                      )}
                                    </div>
                                    <span className="vsite-domain smp-mono">{link.domain}</span>
                                  </div>
                                </div>
                              </div>

                              <div className="vsite-reward-bar">
                                <span><PixelCoin /> 5k cash</span>
                                <span><PixelKey /> 1 key</span>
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
                                    onClick={event => handleVoteClick(link.id, event)}
                                  >
                                    {isVoted ? 'Open Again' : 'Vote Now'}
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
                            ? 'All 11 sites opened today'
                            : 'No sites opened today'}
                        </h4>
                        <p>
                          {filterTab === 'remaining'
                            ? 'Finish each vote on its listing page, then run /vote claim in game.'
                            : 'Choose All Sites to start your checklist.'}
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
                    <h3>Rewards per vote</h3>
                    <p>Full daily sweep across {VOTE_LINKS.length} sites = 55k Cash + 11 Vote Crate Keys</p>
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
                  <MdPeople /> {onlineCount ?? '...'} On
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
                  <CardTitle className="vsc-card-title">Top voters</CardTitle>
                </div>
                <Badge variant="gold">Monthly</Badge>
              </CardHeader>
              <CardContent className="vsc-champ-body">
                {TOP_VOTERS.length > 0 && (
                  <div className="vsc-voters-list">
                    {TOP_VOTERS.map((voter) => (
                      <div className="vsc-voter-row" key={voter.name}>
                        <span className="vsc-voter-rank smp-mono">#{voter.rank}</span>
                        <img loading="lazy" decoding="async" src={getAvatarUrl(voter.name)} alt={voter.name} className="vsc-voter-avatar" />
                        <span className="vsc-voter-name">{voter.name}</span>
                        <span className="vsc-voter-badge smp-mono">{voter.votes}</span>
                      </div>
                    ))}
                  </div>
                )}

                {!TOP_VOTERS.length && (
                  <p className="voter-empty">No verified vote totals yet. Monthly rankings will appear here when available.</p>
                )}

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

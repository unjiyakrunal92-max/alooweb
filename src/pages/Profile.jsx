import { useState, useEffect, useRef } from 'react';
import { useParams, Link } from 'react-router-dom';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import '../styles/LandingTheme.css';
import '../styles/Profile.css';
import {
  MdArrowBack,
  MdStar,
  MdShield,
  MdGavel,
  MdAccessTime,
  MdAttachMoney,
  MdTrendingUp,
  MdCalendarToday,
  MdLeaderboard,
  MdFlashOn,
  MdFavorite,
  MdPublic,
  MdSignalWifi4Bar,
  MdConstruction,
  MdPets,
  MdHistory,
  MdBadge,
  MdVolumeUp,
  MdVolumeOff,
  MdContentCopy,
  MdCheckCircle,
} from 'react-icons/md';
import {
  fetchPlayer,
  fetchPlayers,
  getAvatarUrl,
  formatMoney,
  formatPlaytime,
  formatDate,
  timeAgo,
  sortPlayers,
  isUsingMockData,
} from '../utils/api';
import {
  unlockAudio,
  playProfileOpen,
  playCardReveal,
  playToggleSound,
} from '../utils/soundFx';
import bgImg from '../assets/bg.jpg';
import PrefixBadge from '../components/PrefixBadge';
import DemoBanner from '../components/DemoBanner';
import CountUp from '../components/CountUp';
import Footer from '../components/Footer';
import {
  Badge,
  Button,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  Progress,
} from '../components/ui';
import {
  PixelSword,
  PixelCoin,
  PixelCrown,
  PixelStarCrown,
} from '../components/ui/PixelIcons';

gsap.registerPlugin(ScrollTrigger);

const cleanSkinName = (name) => (name || 'Steve').replace(/^\.+/, '') || 'Steve';

const Profile = () => {
  const { username } = useParams();
  const [player, setPlayer] = useState(null);
  const [rank, setRank] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [demoMode, setDemoMode] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);

  const [soundEnabled, setSoundEnabled] = useState(() => {
    try {
      return localStorage.getItem('aloosmp_profile_sound') !== 'off';
    } catch {
      return true;
    }
  });

  const pageRef = useRef(null);
  const progressBarRef = useRef(null);
  const soundEnabledRef = useRef(soundEnabled);

  useEffect(() => {
    soundEnabledRef.current = soundEnabled;
  }, [soundEnabled]);

  useEffect(() => {
    const handleGesture = () => {
      unlockAudio();
    };
    window.addEventListener('pointerdown', handleGesture, { once: true, passive: true });
    window.addEventListener('keydown', handleGesture, { once: true, passive: true });
    return () => {
      window.removeEventListener('pointerdown', handleGesture);
      window.removeEventListener('keydown', handleGesture);
    };
  }, []);

  useEffect(() => {
    let cancelled = false;

    async function loadProfile() {
      setLoading(true);
      setError(null);

      try {
        const playerData = await fetchPlayer(username);
        if (cancelled) return;
        setPlayer(playerData);
        setDemoMode(isUsingMockData());

        try {
          const allPlayers = await fetchPlayers(200);
          if (!cancelled && Array.isArray(allPlayers)) {
            const sorted = sortPlayers(allPlayers, 'kills');
            const idx = sorted.findIndex(
              (p) => p.username && p.username.toLowerCase() === username.toLowerCase(),
            );
            setRank(idx >= 0 ? idx + 1 : null);
          }
        } catch (rankErr) {
          console.warn('[Profile] Rank calc skipped:', rankErr.message);
        }
      } catch (err) {
        if (!cancelled) setError(err.message);
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    loadProfile();
    return () => {
      cancelled = true;
    };
  }, [username]);

  useEffect(() => {
    if (loading || !player || !pageRef.current) return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    const cleanupFns = [];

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

      const openTl = gsap.timeline({
        defaults: { ease: 'power3.out', force3D: true },
        onStart: () => playProfileOpen(soundEnabledRef.current),
      });

      openTl
        .from('.profile-topbar', {
          y: -12,
          opacity: 0,
          duration: 0.34,
          clearProps: 'transform,opacity',
        })
        .from(
          '.profile-hero-card',
          {
            y: 24,
            scale: 0.96,
            opacity: 0,
            duration: 0.52,
            clearProps: 'transform,opacity',
          },
          '-=0.16',
        )
        .from(
          '.profile-avatar-wrap',
          {
            scale: 0.84,
            y: 14,
            opacity: 0,
            duration: 0.45,
            ease: 'back.out(1.7)',
            clearProps: 'transform,opacity',
          },
          '-=0.3',
        )
        .from(
          ['.profile-identity > *'],
          {
            y: 14,
            opacity: 0,
            duration: 0.38,
            stagger: 0.06,
            clearProps: 'transform,opacity',
          },
          '-=0.32',
        )
        .from(
          '.profile-body-stage',
          {
            y: 28,
            scale: 0.9,
            opacity: 0,
            duration: 0.54,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
          },
          '-=0.36',
        );

      gsap.to('.profile-body-img', {
        y: -7,
        duration: 2.8,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        force3D: true,
      });

      gsap.to('.profile-body-halo', {
        scale: 1.12,
        opacity: 0.95,
        duration: 2.8,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        force3D: true,
      });

      const bigCards = gsap.utils.toArray('.profile-big-card');
      const isFinePointer = window.matchMedia('(pointer: fine)').matches;

      bigCards.forEach((cardEl, idx) => {
        const indicator = cardEl.querySelector('.ui-progress-indicator');

        gsap.fromTo(
          cardEl,
          { y: 42, scale: 1.06, opacity: 0.25 },
          {
            y: 0,
            scale: 1,
            opacity: 1,
            duration: 0.58,
            delay: idx * 0.09,
            ease: 'power3.out',
            force3D: true,
            immediateRender: false,
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: '.profile-spotlight-grid',
              start: 'top 92%',
              once: true,
              onEnter: () => {
                setTimeout(() => {
                  playCardReveal(idx, soundEnabledRef.current);
                }, idx * 140);
              },
            },
          },
        );

        if (indicator) {
          gsap.from(indicator, {
            scaleX: 0,
            transformOrigin: 'left center',
            duration: 0.72,
            delay: 0.14 + idx * 0.09,
            ease: 'power2.out',
            force3D: true,
            immediateRender: false,
            clearProps: 'transform',
            scrollTrigger: {
              trigger: '.profile-spotlight-grid',
              start: 'top 92%',
              once: true,
            },
          });
        }

        if (isFinePointer) {
          const rxTo = gsap.quickTo(cardEl, 'rotateX', { duration: 0.3, ease: 'power2.out' });
          const ryTo = gsap.quickTo(cardEl, 'rotateY', { duration: 0.3, ease: 'power2.out' });

          const onMove = (ev) => {
            const rect = cardEl.getBoundingClientRect();
            const px = (ev.clientX - rect.left) / rect.width - 0.5;
            const py = (ev.clientY - rect.top) / rect.height - 0.5;
            rxTo(-py * 5.5);
            ryTo(px * 5.5);
          };

          const onLeave = () => {
            rxTo(0);
            ryTo(0);
          };

          cardEl.addEventListener('pointermove', onMove);
          cardEl.addEventListener('pointerleave', onLeave);
          cleanupFns.push(() => {
            cardEl.removeEventListener('pointermove', onMove);
            cardEl.removeEventListener('pointerleave', onLeave);
          });
        }
      });

      const secondaryCards = gsap.utils.toArray('.profile-stat-card');
      if (secondaryCards.length) {
        gsap.from(secondaryCards, {
          y: 20,
          duration: 0.38,
          stagger: 0.05,
          ease: 'power2.out',
          force3D: true,
          immediateRender: false,
          clearProps: 'transform',
          scrollTrigger: {
            trigger: '.profile-stats-grid',
            start: 'top 95%',
            once: true,
          },
        });
      }

      const bottomPanels = gsap.utils.toArray('.profile-panel');
      if (bottomPanels.length) {
        gsap.from(bottomPanels, {
          y: 22,
          duration: 0.45,
          stagger: 0.08,
          ease: 'power2.out',
          force3D: true,
          immediateRender: false,
          clearProps: 'transform',
          scrollTrigger: {
            trigger: '.profile-bottom-row',
            start: 'top 95%',
            once: true,
          },
        });
      }

      ScrollTrigger.refresh();
    }, pageRef);

    return () => {
      cleanupFns.forEach((fn) => fn());
      ctx.revert();
    };
  }, [loading, player]);

  const handleToggleSound = () => {
    const next = !soundEnabled;
    setSoundEnabled(next);
    try {
      localStorage.setItem('aloosmp_profile_sound', next ? 'on' : 'off');
    } catch {
      // ignore storage errors
    }
    if (next) {
      playToggleSound(true);
    }
  };

  const handleCopyProfileLink = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopiedLink(true);
    playToggleSound(soundEnabled);
    setTimeout(() => setCopiedLink(false), 2200);
  };

  if (loading) {
    return (
      <div className="landing-root profile-page">
        <div className="profile-inner">
          <Card className="profile-state-card">
            <CardContent className="profile-state-body">
              <div className="profile-loading-pulse" />
              <span className="smp-mono">Loading {username}&apos;s profile...</span>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  if (error || !player) {
    return (
      <div className="landing-root profile-page">
        <div className="profile-inner">
          <Button asChild variant="outline" size="sm">
            <Link to="/leaderboard">
              <MdArrowBack /> Back to Leaderboard
            </Link>
          </Button>
          <Card className="profile-state-card error">
            <CardContent className="profile-state-body">
              <h2>Player &ldquo;{username}&rdquo; not found</h2>
              <p>{error || 'No player record returned from the server API.'}</p>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  const kills = Number(player.kills) || 0;
  const deaths = Number(player.deaths) || 0;
  const money = Number(player.money) || 0;
  const playtimeMinutes = Number(player.playtime_minutes) || 0;
  const kdRatio = deaths === 0 ? kills : kills / deaths;
  const skinKey = cleanSkinName(player.username);

  const BIG_THREE_CARDS = [
    {
      id: 'kills',
      step: '01',
      title: 'Player Kills',
      subtitle: 'PvP Eliminations & Combat Rating',
      value: kills,
      icon: <PixelSword />,
      accentIcon: <MdFlashOn />,
      tone: 'emerald',
      progress: Math.min(100, Math.round((kills / Math.max(kills + deaths, 1)) * 100)),
      metaLabel: 'K/D Efficiency',
      metaValue: `${kdRatio.toFixed(1)} KDR`,
    },
    {
      id: 'money',
      step: '02',
      title: 'Balance & Net Worth',
      subtitle: 'Server Economy Vault',
      value: money,
      formatter: formatMoney,
      icon: <PixelCoin />,
      accentIcon: <MdAttachMoney />,
      tone: 'gold',
      progress: Math.min(100, Math.round(Math.log10(Math.max(money, 10)) * 14)),
      metaLabel: 'Total Score',
      metaValue: Number(player.score || 0).toLocaleString(),
    },
    {
      id: 'playtime',
      step: '03',
      title: 'Total Playtime',
      subtitle: 'Active Time Across Worlds',
      value: playtimeMinutes,
      formatter: formatPlaytime,
      icon: <PixelCrown />,
      accentIcon: <MdAccessTime />,
      tone: 'sky',
      progress: Math.min(100, Math.round((playtimeMinutes / 3000) * 100)),
      metaLabel: 'Blocks Mined',
      metaValue: `${((player.blocks_mined || 0) / 1000).toFixed(1)}K`,
    },
  ];

  const SECONDARY_STATS = [
    { icon: <MdGavel />, value: deaths, label: 'Deaths', color: 'red' },
    { icon: <MdTrendingUp />, value: kdRatio, label: 'K/D Ratio', color: 'cyan', decimals: 1 },
    { icon: <MdPets />, value: player.mob_kills || 0, label: 'Mob Kills', color: 'purple' },
    {
      icon: <MdConstruction />,
      value: (player.blocks_mined || 0) / 1000,
      label: 'Blocks Mined',
      color: 'orange',
      decimals: 1,
      suffix: 'K',
      format: false,
    },
    { icon: <MdStar />, value: Number(player.score || 0), label: 'Total Score', color: 'gold' },
  ];

  return (
    <div ref={pageRef} className="landing-root profile-page">
      <div className="profile-scroll-track" aria-hidden="true">
        <div className="profile-scroll-bar" ref={progressBarRef} />
      </div>
      <div className="profile-inner">
        {/* ════════ TOP ACTION BAR ════════ */}
        <div className="profile-topbar">
          <Button asChild variant="outline" size="sm">
            <Link to="/leaderboard">
              <MdArrowBack /> Back to Leaderboard
            </Link>
          </Button>

          <div className="profile-topbar-actions">
            <Button
              type="button"
              variant={soundEnabled ? 'primary' : 'outline'}
              size="sm"
              onClick={handleToggleSound}
              title={soundEnabled ? 'Mute scroll & reveal sound effects' : 'Enable sound effects'}
            >
              {soundEnabled ? <MdVolumeUp /> : <MdVolumeOff />}
              {soundEnabled ? 'Sound On' : 'Muted'}
            </Button>

            <Button
              type="button"
              variant={copiedLink ? 'gold' : 'secondary'}
              size="sm"
              onClick={handleCopyProfileLink}
            >
              {copiedLink ? <MdCheckCircle /> : <MdContentCopy />}
              {copiedLink ? 'Link Copied' : 'Share Profile'}
            </Button>
          </div>
        </div>

        {demoMode && <DemoBanner />}

        {/* ════════ OPENING HERO CARD ════════ */}
        <Card className="profile-hero-card">
          <div className="profile-banner" style={{ backgroundImage: `url(${bgImg})` }}>
            <div className="profile-banner-overlay" />
            <div className="profile-banner-badges">
              <Badge variant={rank && rank <= 3 ? 'gold' : 'blue'}>
                <MdLeaderboard /> {rank ? `Rank #${rank}` : 'Unranked'}
              </Badge>
              <Badge variant={player.is_online ? 'live' : 'default'}>
                <span className={`profile-status-dot ${player.is_online ? 'alive' : 'dead'}`} />
                {player.is_online ? 'Online Now' : 'Offline'}
              </Badge>
            </div>
          </div>

          <CardContent className="profile-hero-body">
            <div className="profile-hero-left">
              <div className="profile-avatar-wrap">
                <div className="profile-avatar">
                  <img src={getAvatarUrl(skinKey)} alt={player.username} />
                </div>
              </div>

              <div className="profile-identity">
                <div className="profile-name-row">
                  <h1 className="profile-username">{player.username}</h1>
                  {player.prefix && (
                    <PrefixBadge prefix={player.prefix} style={{ fontSize: '12px' }} />
                  )}
                  <Badge variant="gold">
                    <MdStar /> Level {player.player_level}
                  </Badge>
                </div>
                <p className="profile-joined">
                  Joined <strong>{formatDate(player.first_join)}</strong> · Last seen{' '}
                  <strong>{timeAgo(player.last_seen)}</strong> · World:{' '}
                  <strong className="smp-mono">{player.world}</strong>
                </p>
              </div>
            </div>

            <div className="profile-body-stage" aria-hidden="true">
              <div className="profile-body-halo" />
              <div className="profile-body-pedestal" />
              <img
                src={`https://mc-heads.net/body/${skinKey}/180`}
                alt={`${player.username} 3D skin`}
                className="profile-body-img"
              />
            </div>
          </CardContent>
        </Card>

        {/* ════════ SCROLL SHOWCASE: 3 BIG MAIN CARDS (KILLS -> MONEY -> PLAYTIME) ════════ */}
        <section className="profile-spotlight-section">
          <div className="profile-sec-head">
            <div>
              <Badge variant="gold">
                <PixelStarCrown /> Core Player Metrics
              </Badge>
              <h2>
                Combat, Wealth &amp; <span>Playtime</span>
              </h2>
            </div>
            <span className="profile-sec-hint">Scroll-triggered spotlight cards</span>
          </div>

          <div className="profile-spotlight-grid">
            {BIG_THREE_CARDS.map((card) => (
              <Card
                key={card.id}
                interactive
                className={`profile-big-card tone-${card.tone}`}
              >
                <div className="pbc-top-beam" aria-hidden="true" />
                <CardHeader className="pbc-header">
                  <div className="pbc-head-row">
                    <div className="pbc-icon-box">{card.icon}</div>
                    <Badge variant={card.tone === 'gold' ? 'gold' : card.tone === 'emerald' ? 'live' : 'blue'}>
                      #{card.step} Main Stat
                    </Badge>
                  </div>
                  <CardTitle className="pbc-title">{card.title}</CardTitle>
                  <p className="pbc-sub">{card.subtitle}</p>
                </CardHeader>

                <CardContent className="pbc-body">
                  <div className="pbc-big-value smp-mono">
                    <CountUp
                      value={card.value}
                      formatter={card.formatter}
                      format={!card.formatter}
                    />
                  </div>

                  <div className="pbc-meter-wrap">
                    <Progress value={card.progress} max={100} />
                    <div className="pbc-meta-row">
                      <span>{card.metaLabel}</span>
                      <strong className="smp-mono">{card.metaValue}</strong>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* ════════ SECONDARY STATS STRIP ════════ */}
        <div className="profile-stats-grid">
          {SECONDARY_STATS.map((s) => (
            <Card interactive className="profile-stat-card" key={s.label}>
              <CardContent className="psc-inner">
                <div className={`profile-stat-icon ${s.color}`}>{s.icon}</div>
                <div className="profile-stat-text">
                  <div className={`profile-stat-val ${s.color} smp-mono`}>
                    <CountUp
                      value={s.value}
                      formatter={s.formatter}
                      decimals={s.decimals || 0}
                      suffix={s.suffix || ''}
                      format={s.format !== undefined ? s.format : true}
                    />
                  </div>
                  <div className="profile-stat-label">{s.label}</div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* ════════ ACTIVITY & PLAYER INFO PANELS ════════ */}
        <div className="profile-bottom-row">
          <Card className="profile-panel">
            <CardHeader className="pp-head">
              <div className="pp-title-row">
                <MdHistory className="pp-ico" />
                <CardTitle>Activity &amp; Session</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="pp-body">
              <div className="profile-info-list">
                <div className="profile-info-row">
                  <span className="profile-info-label"><MdCalendarToday /> First Joined</span>
                  <span className="profile-info-val smp-mono">{formatDate(player.first_join)}</span>
                </div>
                <div className="profile-info-row">
                  <span className="profile-info-label"><MdAccessTime /> Last Join</span>
                  <span className="profile-info-val">{timeAgo(player.last_join)}</span>
                </div>
                <div className="profile-info-row">
                  <span className="profile-info-label"><MdSignalWifi4Bar /> Last Seen</span>
                  <span className="profile-info-val">{timeAgo(player.last_seen)}</span>
                </div>
                <div className="profile-info-row">
                  <span className="profile-info-label"><MdPublic /> Current World</span>
                  <span className="profile-info-val smp-mono">{player.world}</span>
                </div>
                <div className="profile-info-row">
                  <span className="profile-info-label"><MdSignalWifi4Bar /> Ping</span>
                  <span className="profile-info-val smp-mono">{player.ping}ms</span>
                </div>
                <div className="profile-info-row">
                  <span className="profile-info-label"><MdFavorite /> Status</span>
                  <Badge variant={player.is_online ? 'live' : 'default'}>
                    {player.is_online ? '● Online' : '○ Offline'}
                  </Badge>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="profile-panel">
            <CardHeader className="pp-head">
              <div className="pp-title-row">
                <MdBadge className="pp-ico" />
                <CardTitle>Player Info</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="pp-body">
              <div className="profile-info-list">
                <div className="profile-info-row">
                  <span className="profile-info-label"><MdLeaderboard /> Kill Rank</span>
                  <span className="profile-info-val smp-mono">{rank ? `#${rank}` : '—'}</span>
                </div>
                <div className="profile-info-row">
                  <span className="profile-info-label"><MdStar /> Level</span>
                  <span className="profile-info-val smp-mono">{player.player_level}</span>
                </div>
                <div className="profile-info-row">
                  <span className="profile-info-label"><MdShield /> Rank</span>
                  <span className="profile-info-val">
                    {player.prefix ? (
                      <PrefixBadge prefix={player.prefix} style={{ fontSize: '13px' }} />
                    ) : (
                      player.rank || 'Default'
                    )}
                  </span>
                </div>
                <div className="profile-info-row">
                  <span className="profile-info-label"><MdTrendingUp /> Score</span>
                  <span className="profile-info-val smp-mono">{Number(player.score || 0).toFixed(1)}</span>
                </div>
                <div className="profile-info-row">
                  <span className="profile-info-label"><MdAccessTime /> Playtime</span>
                  <span className="profile-info-val smp-mono">{formatPlaytime(playtimeMinutes)}</span>
                </div>
                <div className="profile-info-row">
                  <span className="profile-info-label"><MdConstruction /> Blocks Mined</span>
                  <span className="profile-info-val smp-mono">{(player.blocks_mined || 0).toLocaleString()}</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Profile;

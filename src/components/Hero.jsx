import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import '../styles/Hero.css';
import {
  MdContentCopy,
  MdCheckCircle,
  MdStorage,
  MdGroups,
  MdPersonPin,
  MdPlayArrow,
  MdLeaderboard,
  MdDesktopWindows,
  MdPhoneAndroid,
  MdPublic,
  MdEmojiEvents,
  MdSatelliteAlt,
  MdHowToVote,
} from 'react-icons/md';
import { fetchPlayers, fetchServerInfo } from '../utils/api';
import CountUp from './CountUp';
import {
  Button,
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  Badge,
  Tabs,
  TabsList,
  TabsTrigger,
  TabsContent,
} from './ui';

const JAVA_IP = 'play.aloosmp.fun';
const JAVA_PORT = '19140';
const BEDROCK_IP = 'play.aloosmp.fun';
const BEDROCK_PORT = '19132';
const MAX_PLAYERS = 100;

const Hero = () => {
  const [copiedMode, setCopiedMode] = useState(null);
  const [onlineCount, setOnlineCount] = useState(null);
  const [totalPlayers, setTotalPlayers] = useState(null);
  const [serverOnline, setServerOnline] = useState(null);
  const [statsLoading, setStatsLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;

    Promise.allSettled([fetchPlayers(200), fetchServerInfo()])
      .then(([playersResult, serverResult]) => {
        if (cancelled) return;

        if (playersResult.status === 'fulfilled') {
          const players = playersResult.value;
          setOnlineCount(players.filter((p) => p.is_online).length);
          setTotalPlayers(players.length);
        } else {
          setOnlineCount(0);
          setTotalPlayers(0);
        }

        if (serverResult.status === 'fulfilled') {
          setServerOnline(serverResult.value.online === true);
        } else {
          setServerOnline(false);
        }
      })
      .finally(() => {
        if (!cancelled) setStatsLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  const handleCopy = (text, mode) => {
    navigator.clipboard.writeText(text);
    setCopiedMode(mode);
    setTimeout(() => setCopiedMode(null), 2200);
  };

  return (
    <section className="hero-section">
      <div className="hero-spotlight hero-spotlight-a" aria-hidden="true" />
      <div className="hero-spotlight hero-spotlight-b" aria-hidden="true" />

      <div className="smp-container hero-inner">
        {/* ════ LEFT COLUMN ════ */}
        <div className="hero-content">
          <div className="hero-status-line">
            <span className={`hero-live-dot ${serverOnline === false ? 'offline' : ''}`} />
            <span>Season 5 — India&apos;s 24/7 Survival &amp; Cross-Play SMP</span>
          </div>

          <h1 className="hero-title">
            Survival Minecraft, built for India.
          </h1>

          <p className="hero-subtitle">
            Play 24/7 on <strong className="smp-mono hero-inline-ip">play.aloosmp.fun</strong> across
            Bedrock (Port 19132), Java (Port 19140), and PojavLauncher. Cracked and premium accounts
            welcome with zero whitelist.
          </p>

          {/* Interactive @shadcn/tabs Quick-Connect Widget */}
          <div className="hero-connect-panel">
            <Tabs defaultValue="bedrock">
              <TabsList aria-label="Minecraft Edition Connection">
                <TabsTrigger value="bedrock">
                  <MdPhoneAndroid /> Bedrock / PE (Main)
                </TabsTrigger>
                <TabsTrigger value="java">
                  <MdDesktopWindows /> Java Edition
                </TabsTrigger>
              </TabsList>

              <TabsContent value="bedrock">
                <div className="hero-ip-card">
                  <div className="hero-ip-meta">
                    <span className="hero-ip-label">Main Server · Bedrock / PE / Pojav (Recommended)</span>
                    <div className="hero-ip-row">
                      <code className="hero-ip-code smp-mono">{BEDROCK_IP}</code>
                      <span className="hero-port-chip smp-mono">
                        <MdStorage /> Port {BEDROCK_PORT}
                      </span>
                    </div>
                  </div>
                  <Button
                    type="button"
                    variant={copiedMode === 'bedrock' ? 'secondary' : 'primary'}
                    size="md"
                    onClick={() => handleCopy(`${BEDROCK_IP}:${BEDROCK_PORT}`, 'bedrock')}
                  >
                    {copiedMode === 'bedrock' ? <MdCheckCircle /> : <MdContentCopy />}
                    {copiedMode === 'bedrock' ? 'Copied!' : 'Copy IP'}
                  </Button>
                </div>
              </TabsContent>

              <TabsContent value="java">
                <div className="hero-ip-card">
                  <div className="hero-ip-meta">
                    <span className="hero-ip-label">Java Server Address</span>
                    <div className="hero-ip-row">
                      <code className="hero-ip-code smp-mono">{JAVA_IP}</code>
                      <span className="hero-port-chip smp-mono">
                        <MdStorage /> Port {JAVA_PORT}
                      </span>
                    </div>
                  </div>
                  <Button
                    type="button"
                    variant={copiedMode === 'java' ? 'secondary' : 'primary'}
                    size="md"
                    onClick={() => handleCopy(`${JAVA_IP}:${JAVA_PORT}`, 'java')}
                  >
                    {copiedMode === 'java' ? <MdCheckCircle /> : <MdContentCopy />}
                    {copiedMode === 'java' ? 'Copied!' : 'Copy IP'}
                  </Button>
                </div>
              </TabsContent>
            </Tabs>
          </div>

          {/* Primary CTAs */}
          <div className="hero-actions">
            <Button variant="primary" size="lg" asChild>
              <a href="#join">
                <MdPlayArrow /> How to Join
              </a>
            </Button>
            <Button variant="gold" size="lg" asChild>
              <Link to="/vote">
                <MdHowToVote /> Vote for Keys
              </Link>
            </Button>
            <Button variant="outline" size="lg" asChild>
              <Link to="/leaderboard">
                <MdLeaderboard /> Leaderboard
              </Link>
            </Button>
          </div>
        </div>

        {/* ════ RIGHT COLUMN — Live Telemetry Card ════ */}
        <Card className="hero-telemetry-card">
          <CardHeader className="hero-telemetry-header">
            <div className="hero-telemetry-top">
              <CardTitle as="h2">Live Server Status</CardTitle>
              {statsLoading ? (
                <Badge variant="default">Checking...</Badge>
              ) : (
                <Badge variant={serverOnline ? 'live' : 'default'}>
                  <span className={`hero-live-dot ${serverOnline ? '' : 'offline'}`} />
                  {serverOnline ? 'Online' : 'Offline'}
                </Badge>
              )}
            </div>
          </CardHeader>

          <CardContent className="hero-telemetry-body">
            <div className="hero-stat-list">
              <div className="hero-stat-row">
                <span className="hero-stat-label">
                  <MdGroups /> Players Online
                </span>
                <span className="hero-stat-value live smp-mono">
                  {statsLoading ? '...' : (
                    <>
                      <CountUp value={onlineCount} format={false} /> / {MAX_PLAYERS}
                    </>
                  )}
                </span>
              </div>

              <div className="hero-stat-row">
                <span className="hero-stat-label">
                  <MdPersonPin /> Total Players
                </span>
                <span className="hero-stat-value accent smp-mono">
                  {statsLoading ? '...' : <CountUp value={totalPlayers} suffix="+" />}
                </span>
              </div>

              <div className="hero-stat-row">
                <span className="hero-stat-label">
                  <MdEmojiEvents /> Active Season
                </span>
                <span className="hero-stat-value">Season 5</span>
              </div>

              <div className="hero-stat-row">
                <span className="hero-stat-label">
                  <MdSatelliteAlt /> Network Node
                </span>
                <span className="hero-stat-value">Mumbai, India</span>
              </div>
            </div>

            <div className="hero-platform-badges">
              <Badge variant="live">
                <MdPhoneAndroid /> Bedrock {BEDROCK_PORT} (Main)
              </Badge>
              <Badge variant="outline">
                <MdDesktopWindows /> Java {JAVA_PORT}
              </Badge>
              <Badge variant="blue">
                <MdPublic /> 1.16 – 26.x
              </Badge>
            </div>

            <div className="hero-dev-strip">
              <span className="hero-dev-tag">DEV</span>
              <div className="hero-dev-copy">
                <strong>Website by Krunal Patel</strong>
                <span>AlooSMP Co-Owner &amp; Dev • Discord: ITZ_KRUNAL</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};

export default Hero;

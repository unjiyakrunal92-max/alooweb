import { useState } from 'react';
import { Link } from 'react-router-dom';
import '../styles/ServerOverview.css';
import {
  MdDns,
  MdDesktopWindows,
  MdPhoneAndroid,
  MdContentCopy,
  MdCheckCircle,
  MdPublic,
  MdLayers,
  MdLockOpen,
  MdShield,
  MdMilitaryTech,
  MdStorefront,
  MdTerrain,
  MdStars,
  MdOpenInNew,
  MdVerified,
  MdLocalFireDepartment,
} from 'react-icons/md';
import { RiDiscordFill } from 'react-icons/ri';
import {
  Card,
  CardContent,
  Badge,
  Button,
  Tabs,
  TabsList,
  TabsTrigger,
  TabsContent,
} from './ui';

const SERVER_SPECS = [
  {
    label: 'Bedrock / PE / Pojav (Main)',
    value: 'play.aloosmp.fun',
    sub: 'Port: 19132 • Recommended',
    icon: <MdPhoneAndroid />,
    accent: '#4ade80',
    copyText: 'play.aloosmp.fun:19132',
  },
  {
    label: 'Java Edition IP',
    value: 'play.aloosmp.fun',
    sub: 'Port: 19140',
    icon: <MdDesktopWindows />,
    accent: '#38bdf8',
    copyText: 'play.aloosmp.fun:19140',
  },
  {
    label: 'Supported Versions',
    value: '1.16 – 26.x',
    sub: 'Native 1.21.10 World',
    icon: <MdLayers />,
    accent: '#818cf8',
  },
  {
    label: 'Account Access',
    value: 'Cracked & Premium',
    sub: 'No Whitelist • Free to Join',
    icon: <MdLockOpen />,
    accent: '#fbbf24',
  },
  {
    label: 'Server Location',
    value: 'India Host',
    sub: 'Low-Ping Mumbai Node',
    icon: <MdPublic />,
    accent: '#f97316',
  },
  {
    label: 'Uptime & Status',
    value: '24/7 Online',
    sub: '100% Monitored Uptime',
    icon: <MdCheckCircle />,
    accent: '#22c55e',
    live: true,
  },
];

const SERVER_PILLARS = [
  {
    icon: <MdTerrain />,
    title: 'Custom Terrain 26.x',
    description: 'TerraformGenerator custom biomes, dramatic mountains, and rich caverns.',
    badge: 'World Gen',
    variant: 'live',
  },
  {
    icon: <MdMilitaryTech />,
    title: 'DeluxeCombat PvP',
    description: 'Smooth hit registration, DonutBounty hunts, and competitive clan wars.',
    badge: 'PvP',
    variant: 'blue',
  },
  {
    icon: <MdStars />,
    title: 'Crates & Enchants',
    description: 'Open ExcellentCrates for rare gear, custom enchants, and rank vouchers.',
    badge: 'Rewards',
    variant: 'gold',
  },
  {
    icon: <MdStorefront />,
    title: 'Player Economy & AH',
    description: 'Clean GUI shops, player chest shops, and a live AxAuctions marketplace.',
    badge: 'Economy',
    variant: 'blue',
  },
  {
    icon: <MdShield />,
    title: 'Grief Prevention',
    description: 'Protect builds, chests, and farms effortlessly with /claim land protection.',
    badge: 'Security',
    variant: 'outline',
  },
  {
    icon: <RiDiscordFill />,
    title: 'Discord Sync & Events',
    description: 'Live Discord bridge, ChatGames, frequent drop parties, and active staff.',
    badge: 'Community',
    variant: 'blue',
  },
  {
    icon: <MdLocalFireDepartment />,
    title: '2b2t India Anarchy',
    description: 'Lawless anarchy with zero rules — switch anytime using /server 2b2t.',
    badge: 'Anarchy',
    variant: 'anarchy',
    to: '/2b2t-india',
  },
];

const DIRECTORY_LINKS = [
  { name: 'PlanetMinecraft', url: 'https://www.planetminecraft.com/server/aloo-smp/' },
  { name: 'Minecraft-MP', url: 'https://minecraft-mp.com/server-s362586/' },
  { name: 'MC Pocket Servers', url: 'https://minecraftpocket-servers.com/server/134299/ping/' },
];

export const ServerOverview = () => {
  const [copiedKey, setCopiedKey] = useState(null);

  const handleCopy = (text, key) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  return (
    <section className="overview-section" id="about-server">
      <div className="smp-container">
        <div className="smp-section-header">
          <Badge variant="blue">
            <MdDns /> Network Specifications
          </Badge>
          <h2 className="smp-section-title">
            About <span>AlooSMP</span> Network
          </h2>
          <p className="smp-section-subtitle">
            24/7 public Java &amp; Bedrock Survival SMP + 2b2t India Anarchy hosted on low-ping
            Indian hardware.
          </p>
        </div>

        <Tabs defaultValue="specs" className="overview-tabs">
          <div className="overview-tabs-center">
            <TabsList aria-label="Server Information Tabs">
              <TabsTrigger value="specs">
                <MdDns /> Connection &amp; Specs
              </TabsTrigger>
              <TabsTrigger value="pillars">
                <MdStars /> Gameplay &amp; Plugins
              </TabsTrigger>
            </TabsList>
          </div>

          <TabsContent value="specs">
            <div className="overview-specs-grid">
              {SERVER_SPECS.map((spec) => (
                <Card interactive key={spec.label} className="ov-spec-card">
                  <CardContent className="ov-spec-inner">
                    <div className="ov-spec-icon" style={{ color: spec.accent }}>
                      {spec.icon}
                    </div>
                    <div className="ov-spec-details">
                      <span className="ov-spec-label">{spec.label}</span>
                      <span className="ov-spec-value smp-mono">
                        {spec.live && <span className="ov-live-dot" />}
                        {spec.value}
                      </span>
                      <span className="ov-spec-sub">{spec.sub}</span>
                    </div>
                    {spec.copyText && (
                      <Button
                        type="button"
                        variant={copiedKey === spec.label ? 'secondary' : 'outline'}
                        size="sm"
                        onClick={() => handleCopy(spec.copyText, spec.label)}
                        aria-label={`Copy ${spec.label}`}
                      >
                        {copiedKey === spec.label ? <MdCheckCircle /> : <MdContentCopy />}
                        {copiedKey === spec.label ? 'Copied' : 'Copy'}
                      </Button>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="pillars">
            <div className="overview-pillars-grid">
              {SERVER_PILLARS.map((pillar) => {
                const body = (
                  <CardContent className="ov-pillar-inner">
                    <div className="ov-pillar-top">
                      <div className="ov-pillar-icon">{pillar.icon}</div>
                      <Badge variant={pillar.variant}>{pillar.badge}</Badge>
                    </div>
                    <h4 className="ov-pillar-title">{pillar.title}</h4>
                    <p className="ov-pillar-desc">{pillar.description}</p>
                  </CardContent>
                );

                if (pillar.to) {
                  return (
                    <Link to={pillar.to} key={pillar.title} className="ov-pillar-link">
                      <Card interactive className="ov-pillar-card">
                        {body}
                      </Card>
                    </Link>
                  );
                }

                return (
                  <Card interactive key={pillar.title} className="ov-pillar-card">
                    {body}
                  </Card>
                );
              })}
            </div>
          </TabsContent>
        </Tabs>

        {/* Official Directory Strip */}
        <div className="overview-directories-strip">
          <div className="directories-label">
            <MdVerified />
            <span>Verified Listings</span>
          </div>
          <div className="directories-pills">
            {DIRECTORY_LINKS.map((item) => (
              <Button key={item.name} variant="outline" size="sm" asChild>
                <a href={item.url} target="_blank" rel="noopener noreferrer">
                  {item.name} <MdOpenInNew />
                </a>
              </Button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServerOverview;

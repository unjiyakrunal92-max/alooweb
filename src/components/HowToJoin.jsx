import { useState } from 'react';
import '../styles/HowToJoin.css';
import {
  MdDownload,
  MdDns,
  MdMenuBook,
  MdEmojiEvents,
  MdRocketLaunch,
  MdPlayArrow,
  MdContentCopy,
  MdCheckCircle,
} from 'react-icons/md';
import { RiDiscordFill } from 'react-icons/ri';
import { Card, CardContent, Badge, Button } from './ui';

const STEPS = [
  {
    id: 1,
    icon: <MdDownload />,
    title: 'Launch Minecraft',
    desc: 'Open Minecraft Java Edition (1.16 – 26.x), Bedrock Edition, MCPE, or PojavLauncher.',
  },
  {
    id: 2,
    icon: <MdDns />,
    title: 'Enter Server IP',
    desc: (
      <>
        Add server <strong className="smp-mono">play.aloosmp.fun</strong> — Bedrock Port{' '}
        <strong className="smp-mono">19132</strong> (Main) · Java Port{' '}
        <strong className="smp-mono">19140</strong>.
      </>
    ),
  },
  {
    id: 3,
    icon: <MdMenuBook />,
    title: 'Follow Server Code',
    desc: 'Read our fair-play guidelines on Survival, or switch to zero-rules anarchy with /server 2b2t.',
  },
  {
    id: 4,
    icon: <MdEmojiEvents />,
    title: 'Build & Conquer',
    desc: 'Claim land, trade on the Auction House, vote for free keys, and climb live leaderboards.',
  },
];

export const HowToJoin = () => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText('play.aloosmp.fun');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section className="join-section" id="join">
      <div className="smp-container">
        <div className="smp-section-header">
          <Badge variant="blue">
            <MdRocketLaunch /> Getting Started
          </Badge>
          <h2 className="smp-section-title">
            How to <span>Join</span> AlooSMP
          </h2>
          <p className="smp-section-subtitle">
            Four quick steps to start playing. Both Java and Bedrock players connect to the same
            world seamlessly.
          </p>
        </div>

        <div className="join-steps-grid">
          {STEPS.map(({ id, icon, title, desc }) => (
            <Card interactive className="join-step-card" key={id}>
              <CardContent className="join-step-inner">
                <div className="join-step-top">
                  <div className="join-step-icon">{icon}</div>
                  <span className="join-step-num smp-mono">0{id}</span>
                </div>
                <h3 className="join-step-title">{title}</h3>
                <p className="join-step-desc">{desc}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <Card className="join-cta-box">
          <CardContent className="join-cta-inner">
            <div className="join-cta-left">
              <span className="join-cta-label">
                Server IP (Bedrock Port 19132 Main • Java Port 19140)
              </span>
              <div className="join-cta-ip-row">
                <code className="join-cta-ip smp-mono">play.aloosmp.fun</code>
                <Button
                  type="button"
                  variant={copied ? 'secondary' : 'outline'}
                  size="sm"
                  onClick={handleCopy}
                >
                  {copied ? <MdCheckCircle /> : <MdContentCopy />}
                  {copied ? 'Copied!' : 'Copy IP'}
                </Button>
              </div>
            </div>

            <div className="join-cta-actions">
              <Button variant="primary" size="md" asChild>
                <a href="#about-server">
                  <MdPlayArrow /> View Server Specs
                </a>
              </Button>
              <Button variant="discord" size="md" asChild>
                <a
                  href="https://discord.gg/Ecf6UJq8MR"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <RiDiscordFill /> Join Discord
                </a>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};

export default HowToJoin;

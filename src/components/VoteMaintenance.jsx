import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  MdBuild,
  MdCheck,
  MdContentCopy,
  MdDns,
  MdHome,
  MdOpenInNew,
  MdSchedule,
  MdShoppingBag,
  MdSyncProblem,
  MdWifi,
} from 'react-icons/md';
import { Badge, Button, Card, CardContent } from './ui';
import Footer from './Footer';
import '../styles/VoteMaintenance.css';

const SERVER_HOST = 'play.aloosmp.fun';
const BEDROCK_PORT = '19132';
const JAVA_PORT = '19140';

/**
 * Rendered on /vote when VOTE_MAINTENANCE.enabled is true.
 * Uses an asymmetric command layout with live server IP copy so players
 * can jump into AlooSMP while vote providers are being reconfigured.
 */
const VoteMaintenance = ({ config, onlineCount = 38 }) => {
  const [copiedKey, setCopiedKey] = useState('');

  const handleCopy = (key, value) => {
    navigator.clipboard.writeText(value);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(''), 2000);
  };

  return (
    <div className="landing-root vote-page vote-maintenance-page">
      <div className="vote-ambient-bg" aria-hidden="true" />

      <main className="vote-maintenance-main">
        <div className="vm-shell">
          {/* Left: Clear status, explanation & primary actions */}
          <section className="vm-hero-col" aria-labelledby="vm-heading">
            <div className="vm-badges">
              <Badge variant="gold">
                <MdBuild /> {config.badgeText}
              </Badge>
              <Badge variant="live">
                <span className="vm-live-dot" aria-hidden="true" />
                {onlineCount} Online Now
              </Badge>
            </div>

            <h1 id="vm-heading" className="vm-title">
              {config.title}
            </h1>

            <p className="vm-subtitle">{config.subtitle}</p>

            <div className="vm-actions">
              <Button asChild variant="primary" size="lg">
                <a
                  href={config.discordUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Join Discord for Updates <MdOpenInNew />
                </a>
              </Button>
              <Button asChild variant="secondary" size="lg">
                <Link to="/">
                  <MdHome /> Back to Home
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link to="/store">
                  <MdShoppingBag /> Visit Store
                </Link>
              </Button>
            </div>
          </section>

          {/* Right: Vote Diagnostics & Quick Play Panel */}
          <Card className="vm-panel-card">
            <div className="vm-top-accent" aria-hidden="true" />
            <CardContent className="vm-panel-body">
              <div className="vm-panel-header">
                <div className="vm-panel-title-wrap">
                  <MdDns className="vm-panel-icon" />
                  <div>
                    <h2 className="vm-panel-title">Vote &amp; Server Status</h2>
                    <p className="vm-panel-desc">
                      Live diagnostics while vote links are offline
                    </p>
                  </div>
                </div>
                <span className="vm-eta-pill smp-mono">
                  <MdSchedule /> {config.eta}
                </span>
              </div>

              <div className="vm-diagnostics-list" role="list">
                <div className="vm-diag-row" role="listitem">
                  <span className="vm-diag-label">
                    <MdSyncProblem className="vm-diag-ico amber" />
                    Vote Providers
                  </span>
                  <span className="vm-diag-state amber">Offline for Fixes</span>
                </div>

                <div className="vm-diag-row" role="listitem">
                  <span className="vm-diag-label">
                    <MdSchedule className="vm-diag-ico sky" />
                    Reward Sync
                  </span>
                  <span className="vm-diag-state sky">Reconfiguring</span>
                </div>

                <div className="vm-diag-row" role="listitem">
                  <span className="vm-diag-label">
                    <MdWifi className="vm-diag-ico green" />
                    AlooSMP Server
                  </span>
                  <span className="vm-diag-state green">Online &amp; Playable</span>
                </div>
              </div>

              <div className="vm-connect-box">
                <div className="vm-connect-head">
                  <span className="vm-connect-label">Play while we fix voting</span>
                  <span className="vm-connect-ports smp-mono">
                    Bedrock {BEDROCK_PORT} · Java {JAVA_PORT}
                  </span>
                </div>

                <button
                  type="button"
                  className={`vm-copy-ip-btn ${copiedKey === 'host' ? 'copied' : ''}`}
                  onClick={() => handleCopy('host', SERVER_HOST)}
                  aria-label={`Copy server IP ${SERVER_HOST}`}
                >
                  <code className="vm-ip-code smp-mono">{SERVER_HOST}</code>
                  <span className="vm-copy-action">
                    {copiedKey === 'host' ? (
                      <>
                        <MdCheck /> Copied
                      </>
                    ) : (
                      <>
                        <MdContentCopy /> Copy IP
                      </>
                    )}
                  </span>
                </button>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default VoteMaintenance;

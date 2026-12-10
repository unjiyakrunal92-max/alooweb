import { Link } from 'react-router-dom';
import { MdHistory, MdOpenInNew, MdStar, MdVolunteerActivism } from 'react-icons/md';
import { Badge, Card, CardContent } from './ui';
import { getAvatarUrl } from '../utils/api';
import '../styles/RecentDonations.css';

const safeAvatar = (username) =>
  getAvatarUrl((username || 'Steve').replace(/^\.+/, '') || 'Steve');

const formatDonationDate = (dateStr) => {
  if (!dateStr) return 'Recent';
  const parsed = new Date(`${dateStr}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) return dateStr;
  return parsed.toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
};

/**
 * Displays the latest individual donations directly below the Monthly Server Goal.
 * Derives its list dynamically from the passed donations array.
 */
const RecentDonations = ({ donations = [] }) => {
  if (!donations.length) return null;

  return (
    <section
      className="recent-donations-section"
      aria-label="Last 3 Donations"
    >
      <div className="recent-donations-head">
        <div className="recent-donations-title-group">
          <span className="recent-live-dot" aria-hidden="true" />
          <h2 className="recent-donations-title">Last 3 Donations</h2>
          <Badge variant="live">
            <MdHistory /> Live Ledger
          </Badge>
        </div>
        <p className="recent-donations-sub">
          Most recent contributions updating the monthly server goal in real time
        </p>
      </div>

      <div className="recent-donations-grid">
        {donations.map((entry, idx) => {
          const isLatest = idx === 0;
          const isAlooTier = entry.tier === 'Aloo Supporter';

          return (
            <Card
              key={entry.id}
              interactive
              className={`recent-donation-card ${isLatest ? 'is-latest' : ''}`}
            >
              <CardContent className="recent-donation-body">
                <div className="recent-donation-top">
                  <Link
                    to={`/profile/${entry.username}`}
                    className="recent-player-link"
                  >
                    <img
                      src={safeAvatar(entry.username)}
                      alt={`${entry.username} Minecraft avatar`}
                      className="recent-player-avatar"
                      loading="lazy"
                    />
                    <div className="recent-player-meta">
                      <span className="recent-player-name">{entry.username}</span>
                      <time
                        className="recent-donation-date smp-mono"
                        dateTime={entry.date}
                      >
                        {formatDonationDate(entry.date)}
                      </time>
                    </div>
                  </Link>

                  <div className="recent-donation-amount-wrap">
                    {isLatest && (
                      <span className="recent-latest-tag">Latest</span>
                    )}
                    <span className="recent-donation-amount smp-mono">
                      ₹{Number(entry.amount).toLocaleString('en-IN')}
                    </span>
                  </div>
                </div>

                <div className="recent-donation-divider" aria-hidden="true" />

                <div className="recent-donation-bottom">
                  <div className="recent-item-info">
                    <span className="recent-item-name">{entry.item}</span>
                    <Badge variant={isAlooTier ? 'gold' : 'blue'}>
                      {isAlooTier ? <MdStar /> : <MdVolunteerActivism />}
                      {entry.tier}
                    </Badge>
                  </div>

                  <Link
                    to={`/profile/${entry.username}`}
                    className="recent-profile-action"
                    aria-label={`View ${entry.username} profile`}
                  >
                    Profile <MdOpenInNew />
                  </Link>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </section>
  );
};

export default RecentDonations;

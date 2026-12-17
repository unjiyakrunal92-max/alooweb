import { Link } from 'react-router-dom';
import { MdArrowForward } from 'react-icons/md';
import { PixelKey, PixelCrown, PixelCoin } from './ui/PixelIcons';
import SupporterHead from './SupporterHead';
import '../styles/RecentDonations.css';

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

export default function RecentDonations({ donations = [] }) {
  if (!donations.length) return null;

  return (
    <section className="recent-donations-section" aria-labelledby="recent-heading">
      <h2 id="recent-heading"><PixelCoin /> Recent donations</h2>
      <ol>
        {donations.map(entry => (
          <li key={entry.id}>
            <Link className={entry.badgeClass} to={`/profile/${entry.username}`}>
              <SupporterHead username={entry.username} className="recent-head" />
              <div className="recent-who">
                <strong>{entry.username}</strong>
                <small>{entry.tier}</small>
              </div>
              <span className="recent-item">
                {/key/i.test(entry.item) ? <PixelKey /> : <PixelCrown />}
                {entry.item}
              </span>
              <time dateTime={entry.date}>{formatDonationDate(entry.date)}</time>
              <b>&#8377;{Number(entry.amount).toLocaleString('en-IN')}</b>
              <MdArrowForward aria-hidden="true" />
            </Link>
          </li>
        ))}
      </ol>
    </section>
  );
}

import { useState, useEffect } from 'react';
import '../styles/ServerStats.css';
import { MdPeople, MdPublic, MdEmojiEvents, MdBolt } from 'react-icons/md';
import { fetchPlayers } from '../utils/api';

const ServerStats = () => {
  const [onlineCount, setOnlineCount] = useState(38);

  useEffect(() => {
    fetchPlayers(200)
      .then((players) => {
        const count = players.filter((p) => p.is_online).length;
        if (count > 0) setOnlineCount(count);
      })
      .catch(() => {});
  }, []);

  const STATS = [
    {
      id: 'online',
      icon: <MdPeople />,
      number: onlineCount.toString(),
      suffix: '/ 100',
      label: 'Players Online',
      tone: 'live',
    },
    {
      id: 'total',
      icon: <MdPublic />,
      number: '1,240',
      suffix: '+',
      label: 'Registered Players',
      tone: 'blue',
    },
    {
      id: 'season',
      icon: <MdEmojiEvents />,
      number: 'S5',
      suffix: '',
      label: 'Current Season',
      tone: 'gold',
    },
    {
      id: 'uptime',
      icon: <MdBolt />,
      number: '99.9',
      suffix: '%',
      label: 'Network Uptime',
      tone: 'blue',
    },
  ];

  return (
    <section className="stats-section" aria-label="Server Telemetry Metrics">
      <div className="smp-container">
        <div className="stats-strip">
          {STATS.map(({ id, icon, number, suffix, label, tone }) => (
            <div className={`stat-cell tone-${tone}`} key={id}>
              <div className="stat-icon-box">{icon}</div>
              <div className="stat-meta">
                <div className={`stat-number tone-${tone} smp-mono`}>
                  {number}
                  {suffix && <span className="stat-suffix">{suffix}</span>}
                </div>
                <div className="stat-label">{label}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServerStats;

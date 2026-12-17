import { useEffect, useState } from 'react';
import { MdSchedule } from 'react-icons/md';
import { voteDay } from '../utils/voteDay';

export default function VoteClock({ onDayChange }) {
  const [now, setNow] = useState(Date.now);
  useEffect(() => {
    function sync() {
      const time = Date.now();
      setNow(time);
      onDayChange(voteDay(time).day);
    }
    sync();
    const id = setInterval(sync, 1000);
    document.addEventListener('visibilitychange', sync);
    return () => {
      clearInterval(id);
      document.removeEventListener('visibilitychange', sync);
    };
  }, [onDayChange]);
  const { seconds } = voteDay(now);
  const display = [Math.floor(seconds / 3600), Math.floor(seconds / 60) % 60, seconds % 60]
    .map(value => String(value).padStart(2, '0')).join(':');
  return (
    <div className="vote-clock">
      <MdSchedule /> Checklist resets in <strong role="timer">{display}</strong>
      <small>Midnight IST &middot; Each site has its own cooldown.</small>
    </div>
  );
}

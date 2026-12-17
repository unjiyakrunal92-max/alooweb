import { useEffect } from 'react';
import './AmbientBackdrop.css';

const lite = navigator.connection?.saveData ||
  navigator.deviceMemory <= 4 || navigator.hardwareConcurrency <= 4;

export function AmbientBackdrop() {
  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle('lite-world', Boolean(lite));
    return () => root.classList.remove('lite-world');
  }, []);

  if (lite) return null;
  return (
    <div className="world-lights" aria-hidden="true">
      {Array.from({ length: 14 }, (_, i) => (
        <i key={i} style={{
          left: (i * 37 % 98) + '%', top: (i * 29 % 97) + '%',
          animationDelay: -i * 1.3 + 's', animationDuration: (7 + i % 5) + 's'
        }} />
      ))}
    </div>
  );
}

export default AmbientBackdrop;

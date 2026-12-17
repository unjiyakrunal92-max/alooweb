import { useState } from 'react';
import { getAvatarUrl } from '../utils/api';
import potato from '../assets/potato.svg';

export default function SupporterHead({ username, className }) {
  const [fallback, setFallback] = useState(0);
  const name = encodeURIComponent(username.replace(/^\.+/, '') || 'Steve');
  const sources = [`https://minotar.net/helm/${name}/96`, getAvatarUrl(name), potato];
  return (
    <img className={className} src={sources[fallback]} alt="" loading="lazy"
      width="64" height="64" onError={() => setFallback(i => Math.min(i + 1, 2))} />
  );
}

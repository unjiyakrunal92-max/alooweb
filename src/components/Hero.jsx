import { useEffect, useRef, useState } from 'react';
import { FaDiscord } from 'react-icons/fa';
import { MdCheck, MdContentCopy, MdDesktopWindows, MdPhoneAndroid, MdPlayArrow } from 'react-icons/md';
import { fetchServerInfo } from '../utils/api';
import '../styles/Hero.css';

const address = 'play.aloosmp.fun';
const editions = [
  { name: 'Bedrock / PE', port: '19132', icon: <MdPhoneAndroid /> },
  { name: 'Java Edition', port: '19140', icon: <MdDesktopWindows /> },
];

// Seven-row pixel lettering keeps the logo crisp at every size.
const glyphs = {
  A: '01110 11011 11011 11111 11011 11011 11011',
  L: '11000 11000 11000 11000 11000 11111 11111',
  O: '01110 11011 11011 11011 11011 11011 01110',
  S: '01111 11000 11000 01110 00011 00011 11110',
  M: '1100011 1110111 1111111 1101011 1100011 1100011 1100011',
  P: '11110 11011 11011 11110 11000 11000 11000',
};

function pixelPath(word, offset) {
  let path = '';
  for (const letter of word) {
    const rows = glyphs[letter].split(' ');
    rows.forEach((row, y) => {
      for (const run of row.matchAll(/1+/g)) {
        path += 'M' + (offset + run.index) + ' ' + y + 'h' + run[0].length + 'v1H' + (offset + run.index) + 'Z';
      }
    });
    offset += rows[0].length + 1;
  }
  return path;
}

const aloo = pixelPath('ALOO', 0);
const smp = pixelPath('SMP', 25);

function Wordmark() {
  return (
    <h1 aria-label="AlooSMP">
      <svg viewBox="-1 -1 46 10" aria-hidden="true">
        <path d={aloo+smp} stroke="#10170e" strokeWidth=".95" />
        <g transform="translate(0 .52)" stroke="#10170e" strokeWidth=".9" paintOrder="stroke">
          <path d={aloo} fill="#a96513" />
          <path d={smp} fill="#859393" />
        </g>
        <path d={aloo} fill="#ffce48" />
        <path d={smp} fill="#fffdf1" />
      </svg>
    </h1>
  );
}

export default function Hero() {
  const [edition, select] = useState(editions[0]);
  const [feedback, report] = useState('');
  const [online, setOnline] = useState(false);
  const timer = useRef();

  useEffect(() => {
    let active = true;
    fetchServerInfo().then(info => { if (active) setOnline(info.online === true); });
    return () => { active = false; clearTimeout(timer.current); };
  }, []);

  async function copy() {
    clearTimeout(timer.current);
    try {
      await navigator.clipboard.writeText(address + ':' + edition.port);
      report('Copied!');
    } catch {
      report('Select the address to copy it manually.');
    }
    timer.current = setTimeout(() => report(''), 3000);
  }

  return (
    <section className="valley">
      <div className="valley-sparks" aria-hidden="true">
        {Array.from({ length: 22 }, (_, i) => (
          <i key={i} style={{ left: (i * 37 % 100) + '%', bottom: (i * 17 % 65) + '%', animationDelay: -i * .73 + 's' }} />
        ))}
      </div>
      <div className="smp-container">
        <div className="spawn">
          <div className="season">Season 5 <span/> {online ? 'Server online' : 'Survival SMP'}</div>
          <Wordmark />
          <p>Build a base, trade with friends and survive together on India&apos;s 24/7 Minecraft server.</p>
          <div className="edition" role="group" aria-label="Choose edition">
            {editions.map(item => (
              <button key={item.name} aria-pressed={edition === item} onClick={() => { select(item); report(''); }}>
                {item.icon}{item.name}
              </button>
            ))}
          </div>
          <div className="connect">
            <code>{address}<span>:{edition.port}</span></code>
            <button onClick={copy}>{feedback === 'Copied!' ? <><MdCheck/> Copied!</> : <><MdContentCopy/> Copy IP</>}</button>
          </div>
          <div role="status" className={feedback === 'Copied!' ? 'copy-success' : ''}>{feedback}</div>
          <div className="spawn-actions">
            <a href="#join"><MdPlayArrow/> How to join</a>
            <a href="https://discord.gg/Ecf6UJq8MR" target="_blank" rel="noreferrer"><FaDiscord/> Join Discord</a>
          </div>
        </div>
      </div>
    </section>
  );
}

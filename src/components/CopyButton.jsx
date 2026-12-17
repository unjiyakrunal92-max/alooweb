import { useEffect, useRef, useState } from 'react';
import { MdCheck, MdContentCopy } from 'react-icons/md';

export default function CopyButton({ value = 'play.aloosmp.fun', label = 'Copy IP' }) {
  const [status, setStatus] = useState('');
  const timer = useRef();
  useEffect(() => () => clearTimeout(timer.current), []);

  async function copy() {
    try {
      await navigator.clipboard.writeText(value);
      setStatus('Copied!');
    } catch {
      window.prompt('Copy manually', value);
      return;
    }
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setStatus(''), 2200);
  }

  return (
    <button className="block-copy" type="button" title={'Copy ' + value} onClick={copy} aria-live="polite">
      {status ? <MdCheck /> : <MdContentCopy />}{status || label}
    </button>
  );
}

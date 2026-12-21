'use client';

import { useEffect, useState } from 'react';
import { Icon } from './icon';

export function CopyButton({ text, label }: { text: string; label?: string }) {
  const [result, setResult] = useState('');

  useEffect(() => {
    if (!result) {
      return undefined;
    }

    const timer = setTimeout(() => setResult(''), 2000);

    return () => clearTimeout(timer);
  }, [result]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setResult('Copied');
    } catch {
      setResult('Copy failed');
    }
  }

  return (
    <button
      className="copy-button"
      type="button"
      title={result || label || 'Copy code'}
      aria-label={result || label || 'Copy code'}
      onClick={copy}
    >
      <Icon name={{ 'Copied': 'check', 'Copy failed': 'error' }[result] ?? 'content_copy'} size={17} />
      <span aria-live="polite" className={label ? '' : 'visually-hidden'}>
        {result || label}
      </span>
    </button>
  );
}

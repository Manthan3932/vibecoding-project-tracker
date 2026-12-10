import { useState } from 'react';

// M7 task-owner — consistent avatar per teammate.
// Photo first (GitHub profile picture); falls back to coloured initials if offline or the image fails.
const MEMBER_STYLE = {
  Manthan: 'bg-brand-primary text-ink',
  Claude: 'bg-pastel-yellow text-ink',
  Cursor: 'bg-night text-white',
  ChatGPT: 'bg-pastel-mint text-ink',
};

const MEMBER_PHOTO = {
  Manthan: 'https://github.com/Manthan3932.png?size=80',
  Claude: 'https://github.com/anthropics.png?size=80',
  Cursor: 'https://github.com/cursor.png?size=80',
  ChatGPT: 'https://github.com/openai.png?size=80',
};

export function initials(name = '') {
  const parts = name.trim().split(/\s+/);
  if (parts.length > 1) return (parts[0][0] + parts[1][0]).toUpperCase();
  return name.slice(0, 2).toUpperCase();
}

export default function Avatar({ name, size = 'sm' }) {
  const [broken, setBroken] = useState(false);
  const dims = size === 'xl' ? 'h-12 w-12 text-base' : size === 'lg' ? 'h-9 w-9 text-sm' : 'h-6 w-6 text-[10px]';
  const photo = MEMBER_PHOTO[name];

  if (photo && !broken) {
    return (
      <img
        src={photo}
        alt={name}
        title={name}
        onError={() => setBroken(true)}
        className={`shrink-0 rounded-full bg-glass object-cover ring-2 ring-glass shadow-brutal-sm ${dims}`}
      />
    );
  }

  return (
    <span
      title={name}
      className={`inline-flex shrink-0 items-center justify-center rounded-full font-mono font-bold ring-2 ring-glass ${dims} ${
        MEMBER_STYLE[name] ?? 'bg-ink-muted text-white'
      }`}
    >
      {initials(name)}
    </span>
  );
}

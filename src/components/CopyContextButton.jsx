import { useState } from 'react';
import { buildPromptContext, copyText } from '../context.js';

export function CopyIcon({ className = 'h-3.5 w-3.5' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <rect x="9" y="9" width="12" height="12" rx="2" />
      <path d="M5 15H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v1" />
    </svg>
  );
}

/** M10 — copies the Markdown briefing for a task. `variant` = 'card' | 'modal'. */
export default function CopyContextButton({ task, onCopied, variant = 'card' }) {
  const [done, setDone] = useState(false);

  const copy = async (e) => {
    e.stopPropagation();
    const ok = await copyText(buildPromptContext(task));
    if (ok) {
      setDone(true);
      setTimeout(() => setDone(false), 1500);
      onCopied?.('Context copied. Paste it into your AI.');
    } else {
      onCopied?.("Couldn't copy — your browser blocked the clipboard.");
    }
  };

  if (variant === 'card') {
    // Icon-only on cards to keep them quiet; the label lives in the tooltip + aria-label.
    return (
      <button
        type="button"
        onClick={copy}
        onKeyDown={(e) => e.stopPropagation()}
        aria-label="Copy Context"
        title="Copy Context — paste into your AI"
        className={`flex h-7 w-7 items-center justify-center rounded-full text-night transition ${done ? 'bg-pastel-mint' : 'bg-pastel-sky hover:bg-[#B5D8FB]'}`}
      >
        {done ? '✓' : <CopyIcon className="h-3.5 w-3.5" />}
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={copy}
      onKeyDown={(e) => e.stopPropagation()}
      className="inline-flex items-center gap-1.5 rounded-full bg-brand-primary px-4 py-2 text-sm font-bold text-white shadow-glow transition hover:-translate-y-0.5"
      title="Copy task + context as an AI prompt"
    >
      <CopyIcon />
      {done ? 'Copied!' : 'Copy Context'}
    </button>
  );
}

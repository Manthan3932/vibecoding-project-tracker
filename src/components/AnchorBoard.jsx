import { useState } from 'react';

// M11 project-deliverables — the four pinned final-project slots (PRD §5 Anchor).
export const DEFAULT_ANCHORS = [
  { id: 'presentation', label: 'Presentation', url: null },
  { id: 'demo', label: 'Demo', url: null },
  { id: 'report', label: 'Report', url: null },
  { id: 'documentation', label: 'Documentation', url: null },
];

const ICONS = {
  presentation: 'M3 4h18v12H3zM8 20h8M12 16v4',
  demo: 'M5 3l14 9-14 9z',
  report: 'M6 2h9l5 5v15H6zM14 2v6h6M9 13h6M9 17h6',
  documentation: 'M4 4h7a3 3 0 0 1 3 3v13a2 2 0 0 0-2-2H4zM20 4h-5a3 3 0 0 0-3 3',
};

function normalize(url) {
  const v = url.trim();
  if (!v) return null;
  return /^https?:\/\//i.test(v) ? v : `https://${v}`;
}

function AnchorCard({ anchor, onChange }) {
  const [value, setValue] = useState(anchor.url ?? '');
  const filled = Boolean(anchor.url);

  const commit = () => {
    const next = normalize(value);
    if (next !== anchor.url) onChange(anchor.id, next);
    setValue(next ?? '');
  };

  return (
    <div className={`flex items-center gap-2 rounded-2xl border border-edge/70 px-3 py-2 shadow-brutal-sm backdrop-blur-md transition ${filled ? 'bg-pastel-mint/70 dark:bg-due-safe/25' : 'bg-glass/55'}`}>
      <div className="flex shrink-0 items-center gap-1.5">
        <span className="flex items-center gap-1.5 text-xs font-bold text-ink">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4 text-ink" aria-hidden="true">
            <path d={ICONS[anchor.id]} />
          </svg>
          {anchor.label}
        </span>
        <span
          className={`h-2.5 w-2.5 rounded-full ${filled ? 'bg-due-safe' : 'bg-ink/15'}`}
          title={filled ? 'Link added' : 'No link yet'}
          aria-label={filled ? `${anchor.label}: link added` : `${anchor.label}: empty`}
        />
      </div>
      <div className="flex min-w-0 flex-1 items-center gap-1.5">
        <input
          type="url"
          inputMode="url"
          aria-label={`${anchor.label} URL`}
          placeholder="Paste URL…"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onBlur={commit}
          onKeyDown={(e) => e.key === 'Enter' && e.currentTarget.blur()}
          className="min-w-0 flex-1 rounded-sm border border-transparent bg-transparent px-1.5 py-0.5 text-[11px] placeholder:text-ink-muted/60 hover:border-ink/10 text-ink outline-none focus:border-brand-primary/40 focus:bg-glass"
        />
        {filled && (
          <a href={anchor.url} target="_blank" rel="noreferrer" className="rounded-full bg-glass px-2 text-xs font-bold text-ink shadow-brutal-sm hover:bg-pastel-yellow" title="Open link">
            ↗
          </a>
        )}
      </div>
    </div>
  );
}

export default function AnchorBoard({ anchors, onChange }) {
  const done = anchors.filter((a) => a.url).length;
  return (
    <section className="mb-6" aria-label="Final project deliverables">
      <header className="mb-2 flex items-center gap-2 px-1">
        <h2 className="font-heading text-sm font-bold text-ink">Final deliverables</h2>
        <span className="font-mono text-xs text-ink-muted">{done}/4</span>
      </header>
      <div className="grid grid-cols-4 gap-3">
        {anchors.map((a) => (
          <AnchorCard key={a.id} anchor={a} onChange={onChange} />
        ))}
      </div>
    </section>
  );
}

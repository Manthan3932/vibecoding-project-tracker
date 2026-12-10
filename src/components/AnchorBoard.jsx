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
    <div className={`flex flex-col gap-2 rounded-xl bg-white p-3 ring-1 transition ${filled ? 'ring-due-safe/40' : 'ring-black/5'}`}>
      <div className="flex items-center justify-between">
        <span className="flex items-center gap-2 text-sm font-medium text-ink">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4 text-brand-primary" aria-hidden="true">
            <path d={ICONS[anchor.id]} />
          </svg>
          {anchor.label}
        </span>
        <span
          className={`h-3 w-3 rounded-full border-2 ${filled ? 'border-due-safe bg-due-safe' : 'border-ink-muted/40 bg-transparent'}`}
          title={filled ? 'Link added' : 'No link yet'}
          aria-label={filled ? `${anchor.label}: link added` : `${anchor.label}: empty`}
        />
      </div>
      <div className="flex items-center gap-1.5">
        <input
          type="url"
          inputMode="url"
          aria-label={`${anchor.label} URL`}
          placeholder="Paste URL…"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onBlur={commit}
          onKeyDown={(e) => e.key === 'Enter' && e.currentTarget.blur()}
          className="min-w-0 flex-1 rounded-lg border border-black/10 bg-surface-page px-2 py-1 font-mono text-[11px] text-ink outline-none focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/20"
        />
        {filled && (
          <a href={anchor.url} target="_blank" rel="noreferrer" className="rounded-md px-1.5 py-1 text-xs text-brand-primary hover:bg-brand-primary/10" title="Open link">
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
    <section className="mb-5 rounded-2xl bg-brand-primary/[0.06] p-3 ring-1 ring-brand-primary/10" aria-label="Final project deliverables">
      <header className="mb-2 flex items-center justify-between px-1">
        <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-brand-primary">Final deliverables</h2>
        <span className="font-mono text-xs text-ink-muted">{done}/4 anchored</span>
      </header>
      <div className="grid grid-cols-4 gap-3">
        {anchors.map((a) => (
          <AnchorCard key={a.id} anchor={a} onChange={onChange} />
        ))}
      </div>
    </section>
  );
}

import { DUE_STYLE } from '../due.js';

const ITEMS = [
  ['safe', '> 2 days'],
  ['warning', '< 24h'],
  ['overdue', 'Past due'],
  ['neutral', 'Done'],
];

export default function DueLegend() {
  return (
    <div className="flex items-center gap-3 font-mono text-[11px] text-ink-muted" aria-label="Due-date legend">
      {ITEMS.map(([key, text]) => (
        <span key={key} className="flex items-center gap-1">
          <span className={`h-2.5 w-2.5 rounded-sm ${DUE_STYLE[key].dot}`} />
          {text}
        </span>
      ))}
    </div>
  );
}

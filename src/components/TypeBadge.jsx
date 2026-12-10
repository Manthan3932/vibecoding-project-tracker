// M6 tag-style — one source of truth for feature vs. bug styling.

export const TYPE_STYLE = {
  feature: { label: 'Feature', text: 'text-[#1C7A50]', iconColor: 'text-feature', bg: 'bg-pastel-mint', hover: 'hover:bg-pastel-mint', stripe: 'border-l-feature', solid: 'bg-pastel-mint' },
  bug: { label: 'Bug', text: 'text-[#C23A4E]', iconColor: 'text-bug', bg: 'bg-pastel-pink', hover: 'hover:bg-pastel-pink', stripe: 'border-l-bug', solid: 'bg-pastel-pink' },
};

export function SparkIcon({ className = 'h-3.5 w-3.5' }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12 2l2.2 6.6L21 11l-6.8 2.4L12 20l-2.2-6.6L3 11l6.8-2.4z" />
    </svg>
  );
}

export function BugIcon({ className = 'h-3.5 w-3.5' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className={className} aria-hidden="true">
      <rect x="8" y="6" width="8" height="14" rx="4" />
      <path d="M9 4l1.5 2M15 4l-1.5 2M3 13h5M16 13h5M4 8l4 2M20 8l-4 2M4 19l4-2M20 19l-4-2M12 10v10" />
    </svg>
  );
}

export function TypeIcon({ type, className }) {
  return type === 'bug' ? <BugIcon className={className} /> : <SparkIcon className={className} />;
}

export default function TypeBadge({ type }) {
  const s = TYPE_STYLE[type] ?? TYPE_STYLE.feature;
  return (
    <span className={`inline-flex shrink-0 items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-bold ${s.bg} ${s.text}`}>
      <TypeIcon type={type} className="h-3 w-3" />
      {s.label}
    </span>
  );
}

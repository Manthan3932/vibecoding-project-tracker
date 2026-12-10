// M7 task-owner — consistent avatar per teammate.
const MEMBER_STYLE = {
  Manthan: 'bg-brand-primary text-white',
  Claude: 'bg-[#D97757] text-white',
  Cursor: 'bg-ink text-white',
  ChatGPT: 'bg-[#10A37F] text-white',
};

export function initials(name = '') {
  const parts = name.trim().split(/\s+/);
  if (parts.length > 1) return (parts[0][0] + parts[1][0]).toUpperCase();
  return name.slice(0, 2).toUpperCase();
}

export default function Avatar({ name, size = 'sm' }) {
  const dims = size === 'lg' ? 'h-9 w-9 text-sm' : 'h-6 w-6 text-[10px]';
  return (
    <span
      title={name}
      className={`inline-flex shrink-0 items-center justify-center rounded-full font-mono font-semibold ring-2 ring-white ${dims} ${
        MEMBER_STYLE[name] ?? 'bg-ink-muted text-white'
      }`}
    >
      {initials(name)}
    </span>
  );
}

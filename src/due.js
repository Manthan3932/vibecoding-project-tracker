// M8 due-tint — derive a visual state from the existing dueDate. No new field.
// Clay theme: a soft card tint + a pill chip per state.

export const DUE_STYLE = {
  safe: { label: 'On track', card: 'bg-glass/65', chip: 'bg-pastel-mint text-[#1C7A50]', dot: 'bg-due-safe' },
  warning: { label: 'Due < 24h', card: 'bg-[#FFF4CC]/75 dark:bg-[#E9A800]/15', chip: 'bg-pastel-yellow text-[#8A6100]', dot: 'bg-due-warning' },
  overdue: { label: 'Past due', card: 'bg-[#FFE3DF]/80 dark:bg-[#FF6B57]/20', chip: 'bg-brand-primary text-white', dot: 'bg-due-overdue' },
  neutral: { label: 'Done', card: 'bg-glass/40 opacity-80', chip: 'bg-glass/60 text-ink-muted', dot: 'bg-due-neutral' },
  none: { label: 'No date', card: 'bg-glass/65', chip: 'bg-glass/60 text-ink-muted', dot: 'bg-ink/30' },
};

/** Hours until the end of the due day (local time). */
export function hoursLeft(dueDate, now = new Date()) {
  if (!dueDate) return null;
  const [y, m, d] = dueDate.split('-').map(Number);
  const end = new Date(y, m - 1, d, 23, 59, 59);
  return (end - now) / 36e5;
}

/** @returns {'safe'|'warning'|'overdue'|'neutral'|'none'} */
export function dueState(task, now = new Date()) {
  if (task.status === 'done') return 'neutral'; // Done always looks neutral, even if it was overdue.
  const h = hoursLeft(task.dueDate, now);
  if (h == null) return 'none';
  if (h < 0) return 'overdue';
  if (h < 24) return 'warning';
  return 'safe'; // 1–2 days and more than 2 days out both stay calm.
}

export function dueText(task, now = new Date()) {
  const h = hoursLeft(task.dueDate, now);
  if (h == null) return '';
  if (task.status === 'done') return task.dueDate;
  if (h < 0) {
    const days = Math.ceil(-h / 24);
    return days <= 1 ? 'overdue' : `${days}d overdue`;
  }
  if (h < 24) return 'due today';
  return `in ${Math.floor(h / 24)}d`;
}

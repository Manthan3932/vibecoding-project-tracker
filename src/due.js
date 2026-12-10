// M8 due-tint — derive a visual state from the existing dueDate. No new field.

export const DUE_STYLE = {
  safe: { label: 'On track', card: 'bg-due-safe/[0.06] ring-1 ring-due-safe/30', chip: 'bg-due-safe/15 text-due-safe', dot: 'bg-due-safe' },
  warning: { label: 'Due < 24h', card: 'bg-due-warning/10 ring-2 ring-due-warning/60', chip: 'bg-due-warning/15 text-due-warning', dot: 'bg-due-warning' },
  overdue: { label: 'Past due', card: 'bg-due-overdue/10 ring-2 ring-due-overdue/70', chip: 'bg-due-overdue text-white', dot: 'bg-due-overdue' },
  neutral: { label: 'Done', card: 'bg-white opacity-75 ring-1 ring-due-neutral/30', chip: 'bg-due-neutral/15 text-due-neutral', dot: 'bg-due-neutral' },
  none: { label: 'No date', card: '', chip: 'bg-surface-page text-ink-muted', dot: 'bg-ink-muted/30' },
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

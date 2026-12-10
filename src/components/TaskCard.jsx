export default function TaskCard({ task, onOpen }) {
  return (
    <article
      role="button"
      tabIndex={0}
      onClick={() => onOpen(task)}
      onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && onOpen(task)}
      className="cursor-pointer rounded-lg border border-black/10 bg-surface-card p-3 text-left transition hover:shadow-md focus:outline-none focus:ring-2 focus:ring-brand-primary/40"
    >
      <h3 className="text-sm font-medium text-ink">{task.title}</h3>
      <p className="mt-2 text-xs text-ink-muted">{task.assignee}</p>
    </article>
  );
}

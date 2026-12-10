import TypeBadge, { TYPE_STYLE } from './TypeBadge.jsx';

export default function TaskCard({ task, onOpen }) {
  const type = TYPE_STYLE[task.type] ?? TYPE_STYLE.feature;
  return (
    <article
      role="button"
      tabIndex={0}
      onClick={() => onOpen(task)}
      onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && onOpen(task)}
      className={`cursor-pointer rounded-lg border border-l-4 border-black/10 bg-surface-card p-3 text-left transition hover:shadow-md focus:outline-none focus:ring-2 focus:ring-brand-primary/40 ${type.stripe}`}
    >
      <div className="mb-1.5 flex items-start justify-between gap-2">
        <h3 className="text-sm font-medium leading-snug text-ink">{task.title}</h3>
        <TypeBadge type={task.type} />
      </div>
      <p className="mt-2 text-xs text-ink-muted">{task.assignee}</p>
    </article>
  );
}

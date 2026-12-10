export default function TaskCard({ task }) {
  return (
    <article className="rounded-lg border border-black/10 bg-surface-card p-3 text-left">
      <h3 className="text-sm font-medium text-ink">{task.title}</h3>
      <p className="mt-2 text-xs text-ink-muted">{task.assignee}</p>
    </article>
  );
}

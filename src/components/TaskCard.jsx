import { TEAM } from '../data.js';
import TypeBadge, { TYPE_STYLE } from './TypeBadge.jsx';
import Avatar from './Avatar.jsx';
import { DUE_STYLE, dueState, dueText } from '../due.js';
import CopyContextButton from './CopyContextButton.jsx';

export default function TaskCard({ task, onOpen, onHandoff, onCopied, flash, now }) {
  const type = TYPE_STYLE[task.type] ?? TYPE_STYLE.feature;
  const due = DUE_STYLE[dueState(task, now)];
  const stop = (e) => e.stopPropagation();

  return (
    <article
      role="button"
      tabIndex={0}
      onClick={() => onOpen(task)}
      onKeyDown={(e) => e.target === e.currentTarget && (e.key === 'Enter' || e.key === ' ') && onOpen(task)}
      className={`cursor-pointer rounded-lg border border-l-4 border-black/10 bg-surface-card p-3 text-left transition hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary/40 ${type.stripe} ${due.card} ${
        flash ? 'animate-handoff' : ''
      }`}
    >
      <div className="mb-1.5 flex items-start justify-between gap-2">
        <h3 className={`text-sm font-medium leading-snug text-ink ${task.status === 'done' ? 'line-through decoration-ink-muted/50' : ''}`}>{task.title}</h3>
        <TypeBadge type={task.type} />
      </div>
      <div className="flex items-center justify-between gap-2">
        {task.dueDate ? (
          <span className={`inline-flex items-center gap-1 rounded px-1.5 py-0.5 font-mono text-[10px] font-medium ${due.chip}`}>
            {dueState(task, now) === 'overdue' && '⚠ '}
            {dueText(task, now)}
          </span>
        ) : (
          <span />
        )}
        <CopyContextButton task={task} onCopied={onCopied} />
      </div>

      <div className="mt-3 flex items-center justify-between gap-2">
        <div className="flex min-w-0 items-center gap-1.5">
          <Avatar name={task.assignee} />
          <span className="truncate text-xs font-medium text-ink">{task.assignee}</span>
        </div>
        <label className="sr-only" htmlFor={`handoff-${task.id}`}>Hand off to…</label>
        <select
          id={`handoff-${task.id}`}
          value=""
          onClick={stop}
          onKeyDown={stop}
          onChange={(e) => e.target.value && onHandoff(task.id, e.target.value)}
          className="max-w-[7.5rem] cursor-pointer rounded-md border border-black/10 bg-surface-page px-1.5 py-0.5 text-[11px] text-ink-muted hover:border-brand-primary/40"
        >
          <option value="">Hand off to…</option>
          {TEAM.filter((m) => m !== task.assignee).map((m) => (
            <option key={m} value={m}>{m}</option>
          ))}
        </select>
      </div>
    </article>
  );
}

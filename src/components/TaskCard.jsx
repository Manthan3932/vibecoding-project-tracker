import { TEAM } from '../data.js';
import TypeBadge, { TYPE_STYLE } from './TypeBadge.jsx';
import Avatar from './Avatar.jsx';
import { DUE_STYLE, dueState, dueText } from '../due.js';
import CopyContextButton from './CopyContextButton.jsx';

/**
 * Card hierarchy (UX):
 *  1. Title — what is it
 *  2. Tags  — type (M6) + due chip (M8)
 *  3. Footer — owner photo + name (M7) | Copy Context (M10) + hand-off (M7)
 */
export default function TaskCard({ task, onOpen, onHandoff, onCopied, flash, now }) {
  const type = TYPE_STYLE[task.type] ?? TYPE_STYLE.feature;
  const state = dueState(task, now);
  const due = DUE_STYLE[state];
  const stop = (e) => e.stopPropagation();

  return (
    <article
      role="button"
      tabIndex={0}
      onClick={() => onOpen(task)}
      onKeyDown={(e) => e.target === e.currentTarget && (e.key === 'Enter' || e.key === ' ') && onOpen(task)}
      className={`group cursor-pointer rounded-md border-2 border-l-[6px] border-ink p-3 text-left shadow-brutal-sm transition hover:-translate-y-0.5 hover:shadow-brutal focus:outline-none focus-visible:ring-4 focus-visible:ring-brand-accent ${type.stripe} ${due.card} ${
        flash ? 'animate-handoff' : ''
      }`}
    >
      {/* 1. Title */}
      <h3 className={`text-sm font-semibold leading-snug text-ink ${task.status === 'done' ? 'line-through decoration-ink/40' : ''}`}>{task.title}</h3>

      {/* 2. Tags */}
      <div className="mt-2 flex flex-wrap items-center gap-1.5">
        <TypeBadge type={task.type} />
        {task.dueDate && (
          <span className={`rounded-full px-2 py-0.5 text-[11px] font-semibold ${due.chip}`}>
            {state === 'overdue' && '⚠ '}
            {dueText(task, now)}
          </span>
        )}
      </div>

      {/* 3. Footer */}
      <div className="mt-3 flex items-center justify-between gap-2 border-t border-ink/10 pt-2.5">
        <div className="flex min-w-0 items-center gap-1.5">
          <Avatar name={task.assignee} />
          <span className="truncate text-xs font-medium text-ink">{task.assignee}</span>
        </div>

        <div className="flex items-center gap-0.5 text-ink-muted">
          <CopyContextButton task={task} onCopied={onCopied} />
          <label className="relative flex h-7 w-7 cursor-pointer items-center justify-center rounded hover:bg-ink/10 hover:text-ink" title="Hand off to…" onClick={stop}>
            <span className="sr-only">Hand off to…</span>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4" aria-hidden="true">
              <path d="M17 3l4 4-4 4M21 7H9M7 21l-4-4 4-4M3 17h12" />
            </svg>
            <select
              aria-label="Hand off to…"
              value=""
              onClick={stop}
              onKeyDown={stop}
              onChange={(e) => e.target.value && onHandoff(task.id, e.target.value)}
              className="absolute inset-0 cursor-pointer opacity-0"
            >
              <option value="">Hand off to…</option>
              {TEAM.filter((m) => m !== task.assignee).map((m) => (
                <option key={m} value={m}>{m}</option>
              ))}
            </select>
          </label>
        </div>
      </div>
    </article>
  );
}

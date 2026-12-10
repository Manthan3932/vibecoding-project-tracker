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
      className={`group cursor-pointer rounded-2xl border border-edge/80 p-3.5 backdrop-blur-md text-left shadow-clay transition duration-300 ease-out hover:-translate-y-1 hover:-rotate-[0.6deg] hover:shadow-brutal-lg focus:outline-none focus-visible:ring-4 focus-visible:ring-brand-primary/30 ${due.card} ${
        flash ? 'animate-handoff' : ''
      }`}
    >
      {/* 1. Type tag (M6) on top, like a label */}
      <div className="flex items-center justify-between gap-2">
        <TypeBadge type={task.type} />
        {task.dueDate && (
          <span className={`whitespace-nowrap rounded-full px-2.5 py-0.5 text-[11px] font-bold ${due.chip}`}>
            {state === 'overdue' && '⚠ '}
            {dueText(task, now)}
          </span>
        )}
      </div>

      {/* 2. Title + one-line description */}
      <h3 className={`mt-2 text-[15px] font-bold leading-snug text-ink ${task.status === 'done' ? 'line-through decoration-ink/30' : ''}`}>{task.title}</h3>
      {task.description && <p className="mt-0.5 truncate text-xs text-ink-muted">{task.description}</p>}

      {/* 3. Footer: owner (M7) · due chip (M8) · Context (M10) · hand-off (M7) */}
      <div className="mt-3 flex items-center justify-between gap-2">
        <div className="flex min-w-0 items-center gap-1.5">
          <Avatar name={task.assignee} />
          <span className="truncate text-xs font-semibold text-ink">{task.assignee}</span>
        </div>

        <div className="flex shrink-0 items-center gap-1 text-ink-muted">
          <CopyContextButton task={task} onCopied={onCopied} />
          <label className="relative flex h-7 w-7 cursor-pointer items-center justify-center rounded-full bg-pastel-lilac/60 text-night transition hover:rotate-180 hover:bg-pastel-lilac" title="Hand off to…" onClick={stop}>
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

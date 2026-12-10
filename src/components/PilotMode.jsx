import { useEffect, useMemo, useState } from 'react';
import { STAGES } from '../data.js';
import { hoursLeft, dueState, dueText, DUE_STYLE } from '../due.js';
import { renderMarkdown } from '../context.js';
import TypeBadge from './TypeBadge.jsx';
import Avatar from './Avatar.jsx';
import CopyContextButton from './CopyContextButton.jsx';

/**
 * M12 secret-sauce — Pilot Mode.
 * "What should I prompt next?" Ranks every open task by urgency and puts the top one
 * in a spotlight with its briefing and a one-click Copy Context, so you go straight
 * from tracker → AI chat without hunting through columns.
 */
export function rankTasks(tasks, now = new Date()) {
  const statusWeight = { 'in-progress': 0, review: 1, todo: 2 };
  return tasks
    .filter((t) => t.status !== 'done')
    .map((t) => {
      const h = hoursLeft(t.dueDate, now);
      let score = h == null ? 500 : h; // no due date → after dated work
      score += statusWeight[t.status] * 12; // finish what's started first
      if (t.type === 'bug') score -= 6; // bugs jump the queue a little
      return { task: t, score };
    })
    .sort((a, b) => a.score - b.score)
    .map((x) => x.task);
}

function reason(task, now) {
  const state = dueState(task, now);
  if (state === 'overdue') return `It's ${dueText(task, now)} — land it first.`;
  if (state === 'warning') return 'Due today — one focused prompt could close it.';
  if (task.status === 'in-progress') return 'Already in flight — finish before starting something new.';
  if (task.status === 'review') return 'Waiting for review — check the AI output and ship it.';
  return 'Next in line. Brief your AI teammate and get it moving.';
}

export default function PilotMode({ tasks, now, onClose, onOpen, onMove, onCopied }) {
  const queue = useMemo(() => rankTasks(tasks, now), [tasks, now]);
  const [index, setIndex] = useState(0);
  const task = queue[Math.min(index, queue.length - 1)];

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') setIndex((i) => Math.min(i + 1, queue.length - 1));
      if (e.key === 'ArrowLeft') setIndex((i) => Math.max(i - 1, 0));
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose, queue.length]);

  const stageIndex = task ? STAGES.findIndex((s) => s.id === task.status) : -1;
  const nextStage = STAGES[stageIndex + 1];

  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center bg-ink/80 p-4 backdrop-blur-md" onMouseDown={onClose}>
      <div onMouseDown={(e) => e.stopPropagation()} className="animate-pilot w-full max-w-3xl">
        <div className="mb-3 flex items-center justify-between text-white">
          <p className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-brand-accent">
            <span className="h-2 w-2 animate-pulse rounded-full bg-brand-accent" /> Pilot Mode
          </p>
          <p className="font-mono text-xs text-white/60">
            {queue.length ? `${Math.min(index, queue.length - 1) + 1} / ${queue.length} open tasks · ← → to fly through` : ''}
          </p>
        </div>

        {!task ? (
          <div className="rounded-2xl bg-white p-10 text-center">
            <p className="font-heading text-2xl font-semibold text-ink">Clear skies. ✈</p>
            <p className="mt-2 text-sm text-ink-muted">Every task is done. Go anchor your deliverables.</p>
          </div>
        ) : (
          <article className={`overflow-hidden rounded-2xl bg-white shadow-2xl ring-4 ${dueState(task, now) === 'overdue' ? 'ring-due-overdue/70' : dueState(task, now) === 'warning' ? 'ring-due-warning/70' : 'ring-brand-primary/40'}`}>
            <div className="border-b border-black/5 p-6">
              <div className="mb-2 flex flex-wrap items-center gap-2">
                <TypeBadge type={task.type} />
                <span className="font-mono text-[11px] uppercase text-ink-muted">{STAGES[stageIndex]?.label}</span>
                {task.dueDate && (
                  <span className={`rounded px-1.5 py-0.5 font-mono text-[10px] font-medium ${DUE_STYLE[dueState(task, now)].chip}`}>{dueText(task, now)}</span>
                )}
              </div>
              <h2 className="font-heading text-2xl font-semibold text-ink">{task.title}</h2>
              <p className="mt-1 text-sm text-ink-muted">{task.description}</p>
              <p className="mt-3 rounded-lg bg-brand-accent/15 px-3 py-2 text-sm text-ink">
                <strong>Why now:</strong> {reason(task, now)}
              </p>
            </div>

            <div
              className="max-h-64 overflow-y-auto bg-surface-page/60 px-6 py-4 text-[13px] text-ink"
              dangerouslySetInnerHTML={{ __html: renderMarkdown(task.context ?? '') || '<p class="text-ink-muted">No context yet — open the task and write a briefing.</p>' }}
            />

            <footer className="flex flex-wrap items-center justify-between gap-3 border-t border-black/5 px-6 py-4">
              <div className="flex items-center gap-2 text-sm text-ink">
                <Avatar name={task.assignee} size="lg" />
                <span>
                  Flying with <strong>{task.assignee}</strong>
                </span>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <button type="button" onClick={() => onOpen(task)} className="rounded-lg px-3 py-2 text-sm text-ink-muted hover:bg-surface-page">
                  Edit
                </button>
                {nextStage && (
                  <button type="button" onClick={() => onMove(task.id, nextStage.id)} className="rounded-lg border border-black/10 px-3 py-2 text-sm font-medium text-ink hover:bg-surface-page">
                    Move to {nextStage.label} →
                  </button>
                )}
                <CopyContextButton task={task} onCopied={onCopied} variant="modal" />
              </div>
            </footer>
          </article>
        )}

        <div className="mt-3 flex justify-between">
          <button type="button" disabled={index === 0} onClick={() => setIndex((i) => i - 1)} className="rounded-lg px-3 py-1.5 text-sm text-white/80 hover:bg-white/10 disabled:opacity-30">
            ← Previous
          </button>
          <button type="button" onClick={onClose} className="rounded-lg px-3 py-1.5 text-sm text-white/80 hover:bg-white/10">
            Land (Esc)
          </button>
          <button type="button" disabled={index >= queue.length - 1} onClick={() => setIndex((i) => i + 1)} className="rounded-lg px-3 py-1.5 text-sm text-white/80 hover:bg-white/10 disabled:opacity-30">
            Next →
          </button>
        </div>
      </div>
    </div>
  );
}

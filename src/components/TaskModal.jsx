import { useEffect, useState } from 'react';
import { STAGES, TEAM, TASK_TYPES } from '../data.js';
import TypeBadge, { TYPE_STYLE, TypeIcon } from './TypeBadge.jsx';
import Avatar from './Avatar.jsx';
import { CONTEXT_TOOLS, renderMarkdown, timeAgo } from '../context.js';
import CopyContextButton from './CopyContextButton.jsx';

const label = 'mb-1 block font-mono text-[11px] font-medium uppercase tracking-wider text-ink-muted';
const input =
  'w-full rounded-xl border border-ink/10 bg-white px-3 py-2 text-sm text-ink outline-none focus:border-brand-primary focus:ring-4 focus:ring-brand-primary/15';

/**
 * Add / edit modal. `task` is the draft to edit; `isNew` switches the header + hides delete.
 */
export default function TaskModal({ task, isNew, onSave, onDelete, onClose, onCopied }) {
  const [draft, setDraft] = useState(() => ({ context: '', contextTool: null, contextUpdatedAt: null, ...task }));
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [showPreview, setShowPreview] = useState(true);

  // M9 — context edits stamp contextUpdatedAt automatically.
  const setContext = (e) => {
    const value = e.target.value;
    setDraft((d) => ({ ...d, context: value, contextUpdatedAt: new Date().toISOString() }));
  };

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  const set = (field) => (e) => setDraft((d) => ({ ...d, [field]: e.target.value || (field === 'dueDate' ? null : '') }));

  const submit = (e) => {
    e.preventDefault();
    if (!draft.title.trim()) return;
    onSave({ ...draft, title: draft.title.trim() });
  };

  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center bg-ink/50 p-4 backdrop-blur-sm" onMouseDown={onClose}>
      <form
        onSubmit={submit}
        onMouseDown={(e) => e.stopPropagation()}
        className="max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-white/70 bg-white/75 p-6 shadow-brutal-lg backdrop-blur-2xl lg:max-w-4xl"
      >
        <header className={`-mx-6 -mt-6 mb-5 flex items-start justify-between gap-4 rounded-t-2xl border-t-4 px-6 pt-5 ${draft.type === 'bug' ? 'border-bug' : 'border-feature'}`}>
          <div>
            <p className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-ink-muted">
              <TypeBadge type={draft.type} />
              {isNew ? 'New task' : task.id}
            </p>
            <h2 className="font-heading text-xl font-semibold text-ink">{isNew ? 'What are we building?' : 'Edit task'}</h2>
          </div>
          <button type="button" onClick={onClose} className="rounded-lg p-1 text-ink-muted hover:bg-surface-page" aria-label="Close">
            ✕
          </button>
        </header>

        <div className="grid grid-cols-2 gap-4">
          <div className="col-span-2">
            <label className={label} htmlFor="title">Title</label>
            <input id="title" autoFocus required className={input} value={draft.title} onChange={set('title')} placeholder="e.g. Fix nav on mobile" />
          </div>

          <div className="col-span-2">
            <label className={label} htmlFor="description">Description</label>
            <textarea id="description" rows={3} className={input} value={draft.description} onChange={set('description')} />
          </div>

          <div>
            <span className={label}>Type</span>
            <div className="flex gap-2" role="radiogroup" aria-label="Type">
              {TASK_TYPES.map((t) => {
                const s = TYPE_STYLE[t];
                const on = draft.type === t;
                return (
                  <button
                    key={t}
                    type="button"
                    role="radio"
                    aria-checked={on}
                    onClick={() => setDraft((d) => ({ ...d, type: t }))}
                    className={`flex flex-1 items-center justify-center gap-1.5 rounded-lg border px-3 py-2 text-sm font-medium transition ${
                      on ? `${s.solid} border border-transparent font-bold ${s.text} shadow-brutal-sm` : `border border-ink/10 bg-white text-ink-muted ${s.hover}`
                    }`}
                  >
                    <TypeIcon type={t} />
                    {s.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <label className={label} htmlFor="status">Status</label>
            <select id="status" className={input} value={draft.status} onChange={set('status')}>
              {STAGES.map((s) => (
                <option key={s.id} value={s.id}>{s.label}</option>
              ))}
            </select>
          </div>

          <div>
            <label className={label} htmlFor="assignee">Assignee · hand off to…</label>
            <div className="flex items-center gap-2">
            <Avatar name={draft.assignee} size="lg" />
            <select id="assignee" className={input} value={draft.assignee} onChange={set('assignee')}>
              {TEAM.map((m) => (
                <option key={m} value={m}>{m}</option>
              ))}
            </select>
            </div>
          </div>

          <div>
            <label className={label} htmlFor="dueDate">Due date</label>
            <input id="dueDate" type="date" className={input} value={draft.dueDate ?? ''} onChange={set('dueDate')} />
          </div>

          <p className="col-span-2 font-mono text-xs text-ink-muted">Created {draft.createdDate}</p>

          {/* M9 task-context */}
          <section className="col-span-2 rounded-xl border border-brand-primary/20 bg-brand-primary/[0.03] p-4">
            <div className="mb-2 flex items-center justify-between gap-2">
              <label htmlFor="context" className="font-heading text-sm font-semibold text-ink">
                Context <span className="font-sans text-xs font-normal text-ink-muted">· the briefing your next AI teammate reads</span>
              </label>
              <div className="flex items-center gap-2">
                <button type="button" onClick={() => setShowPreview((v) => !v)} className="rounded-md px-2 py-1 font-mono text-[11px] text-brand-primary hover:bg-brand-primary/10">
                  {showPreview ? 'Hide preview' : 'Show preview'}
                </button>
                <CopyContextButton task={draft} onCopied={onCopied} variant="modal" />
              </div>
            </div>
            <div className={`grid gap-3 ${showPreview ? 'grid-cols-2' : 'grid-cols-1'}`}>
              <textarea
                id="context"
                rows={12}
                spellCheck={false}
                className={`${input} font-mono text-[12.5px] leading-relaxed`}
                value={draft.context}
                onChange={setContext}
                placeholder="## Context&#10;**Background** …"
              />
              {showPreview && (
                <div
                  aria-label="Markdown preview"
                  className="max-h-[19rem] overflow-y-auto rounded-lg border border-black/5 bg-white px-3 py-2 text-[13px] text-ink"
                  dangerouslySetInnerHTML={{ __html: renderMarkdown(draft.context) || '<p class="text-ink-muted">Preview appears here.</p>' }}
                />
              )}
            </div>
            <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <label htmlFor="contextTool" className="font-mono text-[11px] uppercase tracking-wider text-ink-muted">AI tool</label>
                <select
                  id="contextTool"
                  className="rounded-lg border border-black/10 bg-white px-2 py-1 text-sm text-ink"
                  value={draft.contextTool ?? ''}
                  onChange={(e) => setDraft((d) => ({ ...d, contextTool: e.target.value || null }))}
                >
                  <option value="">—</option>
                  {CONTEXT_TOOLS.map((t) => (
                    <option key={t} value={t}>{t}</option>
                  ))}
                </select>
              </div>
              <p className="font-mono text-[11px] text-ink-muted" title={draft.contextUpdatedAt ?? ''}>
                {draft.contextUpdatedAt ? `last updated ${timeAgo(draft.contextUpdatedAt)}` : 'not edited yet'}
              </p>
            </div>
          </section>
        </div>

        <footer className="mt-6 flex items-center justify-between gap-3 border-t border-black/5 pt-4">
          {!isNew ? (
            confirmDelete ? (
              <div className="flex items-center gap-2 text-sm">
                <span className="text-due-overdue">Delete this task? This can't be undone.</span>
                <button type="button" onClick={() => onDelete(task.id)} className="rounded-lg bg-due-overdue px-3 py-1.5 font-medium text-white">
                  Delete
                </button>
                <button type="button" onClick={() => setConfirmDelete(false)} className="rounded-lg px-3 py-1.5 text-ink-muted hover:bg-surface-page">
                  Keep
                </button>
              </div>
            ) : (
              <button type="button" onClick={() => setConfirmDelete(true)} className="rounded-lg px-3 py-2 text-sm font-medium text-due-overdue hover:bg-due-overdue/10">
                Delete task
              </button>
            )
          ) : (
            <span />
          )}
          <div className="flex gap-2">
            <button type="button" onClick={onClose} className="rounded-lg px-4 py-2 text-sm text-ink-muted hover:bg-surface-page">
              Cancel
            </button>
            <button type="submit" className="rounded-lg bg-brand-primary px-4 py-2 text-sm font-medium text-white hover:bg-brand-primary/90">
              {isNew ? 'Create task' : 'Save changes'}
            </button>
          </div>
        </footer>
      </form>
    </div>
  );
}

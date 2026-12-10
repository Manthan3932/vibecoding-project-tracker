import { useState, useEffect, useCallback } from 'react';
import { STAGES, TEAM, seedTasks, makeTask } from './data.js';
import Board from './components/Board.jsx';
import TaskModal from './components/TaskModal.jsx';
import Avatar from './components/Avatar.jsx';
import Toast from './components/Toast.jsx';
import AnchorBoard, { DEFAULT_ANCHORS } from './components/AnchorBoard.jsx';
import PilotMode from './components/PilotMode.jsx';
import { chime } from './sound.js';

export { STAGES, TEAM };

/**
 * @typedef {Object} Task
 * @property {string} id
 * @property {string} title
 * @property {string} description
 * @property {'feature'|'bug'} type
 * @property {'todo'|'in-progress'|'review'|'done'} status
 * @property {string} assignee
 * @property {string|null} dueDate     ISO 'YYYY-MM-DD'
 * @property {string} createdDate      ISO 'YYYY-MM-DD'
 */

/**
 * A tiny localStorage hook — survives reloads, no library needed.
 */
export function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    try {
      const raw = window.localStorage.getItem(key);
      if (raw != null) return JSON.parse(raw);
    } catch {
      /* fall through */
    }
    return typeof initialValue === 'function' ? initialValue() : initialValue;
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch {
      /* quota or private-mode error — silently ignore for hackathon */
    }
  }, [key, value]);

  return [value, setValue];
}

export default function App() {
  const [tasks, setTasks] = useLocalStorage('vibetracker.tasks', seedTasks);
  // { task, isNew } while the modal is open, otherwise null.
  const [editing, setEditing] = useState(null);

  const openNew = () => setEditing({ task: makeTask(), isNew: true });
  const openEdit = (task) => setEditing({ task, isNew: false });
  const closeModal = () => setEditing(null);

  const saveTask = (task) => {
    setTasks((all) => (all.some((t) => t.id === task.id) ? all.map((t) => (t.id === task.id ? task : t)) : [...all, task]));
    closeModal();
  };

  const deleteTask = (id) => {
    setTasks((all) => all.filter((t) => t.id !== id));
    closeModal();
  };

  // M12 secret-sauce — drag-to-move + Pilot Mode.
  const [pilot, setPilot] = useState(false);
  const moveTask = (id, status) => {
    const task = tasks.find((t) => t.id === id);
    if (!task || task.status === status) return;
    setTasks((all) => all.map((t) => (t.id === id ? { ...t, status } : t)));
    const label = STAGES.find((s) => s.id === status)?.label;
    chime(status === 'done' ? 'done' : 'move');
    notify(status === 'done' ? `Shipped “${task.title}”. Nice landing.` : `Moved to ${label}.`);
  };

  useEffect(() => {
    const onKey = (e) => {
      const typing = /INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName ?? '');
      if (typing || editing || e.metaKey || e.ctrlKey || e.altKey) return;
      if (e.key.toLowerCase() === 'p') setPilot((v) => !v);
      if (e.key.toLowerCase() === 'n' && !pilot) {
        e.preventDefault();
        setEditing({ task: makeTask(), isNew: true });
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [editing, pilot]);

  // M11 project-deliverables
  const [anchors, setAnchors] = useLocalStorage('vibetracker.anchors', DEFAULT_ANCHORS);
  const updateAnchor = (id, url) => {
    setAnchors((all) => all.map((a) => (a.id === id ? { ...a, url } : a)));
    if (url) notify('Deliverable anchored.');
  };

  // M8 due-tint — re-evaluate once a minute so colors update by themselves.
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 60_000);
    return () => clearInterval(t);
  }, []);

  // Toasts (M7 handoff, M10 copy).
  const [toast, setToast] = useState(null);
  const notify = useCallback((message) => setToast({ message, id: Date.now() }), []);
  const clearToast = useCallback(() => setToast(null), []);

  // M7 task-owner — reassign + visual acknowledgement.
  const [flashId, setFlashId] = useState(null);
  const handoff = (id, name) => {
    setTasks((all) => all.map((t) => (t.id === id ? { ...t, assignee: name } : t)));
    setFlashId(id);
    setTimeout(() => setFlashId((f) => (f === id ? null : f)), 1900);
    notify(`Handed off to ${name}. They've got it.`);
  };

  return (
    <div className="min-h-screen p-4 lg:px-[2cm] lg:py-8">
      <div className="flex min-h-[calc(100vh-4rem)] overflow-hidden rounded-[32px] border border-white/60 bg-white/35 shadow-[0_30px_80px_-30px_rgba(30,34,53,0.35)] backdrop-blur-2xl">
        <div className="min-w-0 flex-1 px-6 py-7 lg:px-9">
          <header className="flex flex-wrap items-center justify-between gap-4 border-b border-white/60 pb-6">
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-primary text-white shadow-glow">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6" aria-hidden="true"><path d="M5 12l5 5L20 7" /></svg>
              </span>
              <div>
                <h1 className="font-heading text-3xl font-bold tracking-tight text-ink">PromptPilot</h1>
                <p className="text-sm text-ink-muted">Every task remembers the prompt that built it.</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex -space-x-2" aria-label="Team">
                {TEAM.map((name) => {
                  const driving = tasks.filter((t) => t.assignee === name && (t.status === 'in-progress' || t.status === 'review'));
                  return (
                    <span key={name} className="transition hover:z-10 hover:-translate-y-1" title={driving.length ? `${name} · driving: ${driving.map((t) => t.title).join(', ')}` : `${name} · free`}>
                      <Avatar name={name} size="lg" />
                    </span>
                  );
                })}
              </div>
              <button
                onClick={() => setPilot(true)}
                title="Spotlight the most urgent task (P)"
                className="flex items-center gap-2 rounded-full border border-white/70 bg-white/60 px-4 py-2.5 backdrop-blur-md text-sm font-bold text-ink shadow-brutal transition hover:-translate-y-0.5 focus:outline-none focus-visible:ring-4 focus-visible:ring-brand-primary/30"
              >
                <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-brand-primary" />
                Pilot Mode
                <kbd className="rounded-md bg-pastel-stone px-1.5 font-mono text-[10px]">P</kbd>
              </button>
              <button
                onClick={openNew}
                title="New task (N)"
                className="rounded-full bg-brand-primary px-5 py-2.5 text-sm font-bold text-white shadow-glow transition hover:-translate-y-0.5 focus:outline-none focus-visible:ring-4 focus-visible:ring-brand-primary/30"
              >
                + Add task
              </button>
            </div>
          </header>

          <div className="mt-6">
            <AnchorBoard anchors={anchors} onChange={updateAnchor} />
          </div>

          <Board tasks={tasks} onOpen={openEdit} onHandoff={handoff} onCopied={notify} onMove={moveTask} flashId={flashId} now={now} />
        </div>
      </div>

      {pilot && (
        <PilotMode
          tasks={tasks}
          now={now}
          onClose={() => setPilot(false)}
          onOpen={(t) => {
            setPilot(false);
            openEdit(t);
          }}
          onMove={moveTask}
          onCopied={notify}
        />
      )}

      {editing && (
        <TaskModal
          key={editing.task.id}
          task={editing.task}
          isNew={editing.isNew}
          onSave={saveTask}
          onDelete={deleteTask}
          onClose={closeModal}
          onCopied={notify}
        />
      )}

      <Toast toast={toast} onDone={clearToast} />
    </div>
  );
}

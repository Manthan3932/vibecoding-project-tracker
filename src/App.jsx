import { useState, useEffect, useCallback } from 'react';
import { STAGES, TEAM, seedTasks, makeTask } from './data.js';
import Board from './components/Board.jsx';
import TaskModal from './components/TaskModal.jsx';
import TeamStrip from './components/TeamStrip.jsx';
import Toast from './components/Toast.jsx';
import DueLegend from './components/DueLegend.jsx';
import AnchorBoard, { DEFAULT_ANCHORS } from './components/AnchorBoard.jsx';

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
    <div className="min-h-screen px-6 py-6">
      <header className="mb-6 flex items-end justify-between">
        <div>
          <h1 className="font-heading text-2xl font-semibold text-ink">
            Prompt<span className="text-brand-primary">Pilot</span>
            <span className="ml-1 inline-block h-2 w-2 rounded-full bg-brand-accent align-middle" />
          </h1>
          <p className="text-sm text-ink-muted">Every task remembers the prompt that built it.</p>
        </div>
        <button onClick={openNew} className="rounded-lg bg-brand-primary px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-brand-primary/90 focus:outline-none focus:ring-2 focus:ring-brand-primary/40">
          + New task
        </button>
      </header>

      <AnchorBoard anchors={anchors} onChange={updateAnchor} />

      <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
        <TeamStrip tasks={tasks} />
        <DueLegend />
      </div>

      <Board tasks={tasks} onOpen={openEdit} onHandoff={handoff} onCopied={notify} flashId={flashId} now={now} />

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

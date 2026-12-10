import { useState, useEffect } from 'react';
import { STAGES, TEAM, seedTasks } from './data.js';
import Board from './components/Board.jsx';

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
  const [tasks] = useLocalStorage('vibetracker.tasks', seedTasks);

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
      </header>

      <Board tasks={tasks} />
    </div>
  );
}

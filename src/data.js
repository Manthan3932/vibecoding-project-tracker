// Shared constants, the locked Task model helpers and the seed board.
import { CONTEXT_TEMPLATE } from './context.js';

// The four columns of the board, in render order (PRD §7).
export const STAGES = [
  { id: 'todo', label: 'To Do' },
  { id: 'in-progress', label: 'In Progress' },
  { id: 'review', label: 'Review' },
  { id: 'done', label: 'Done' },
];

// PRD §8 — the only valid values for Task.assignee.
export const TEAM = ['Manthan', 'Claude', 'Cursor', 'ChatGPT'];

export const TASK_TYPES = ['feature', 'bug'];

/** ISO 'YYYY-MM-DD' for today + n days, in local time. */
export function isoDate(offsetDays = 0) {
  const d = new Date();
  d.setDate(d.getDate() + offsetDays);
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${d.getFullYear()}-${m}-${day}`;
}

export function newId() {
  return `t-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;
}

/** @returns {import('./App').Task} */
export function makeTask(fields = {}) {
  return {
    id: newId(),
    title: '',
    description: '',
    type: 'feature',
    status: 'todo',
    assignee: TEAM[0],
    dueDate: null,
    createdDate: isoDate(0),
    // M9 task-context
    context: CONTEXT_TEMPLATE,
    contextTool: null,
    contextUpdatedAt: null,
    ...fields,
  };
}

// Seed tasks, relative to today so the board always looks alive on first load.
export function seedTasks() {
  return [
    makeTask({
      id: 'seed-1',
      title: 'Hero copy for portfolio landing',
      description: 'Write a punchy one-liner and sub-headline for the landing hero.',
      type: 'feature',
      status: 'todo',
      assignee: 'ChatGPT',
      dueDate: isoDate(5),
      createdDate: isoDate(-2),
    }),
    makeTask({
      id: 'seed-2',
      title: 'Fix mobile nav overlap',
      description: 'Burger menu overlaps the logo below 400px width.',
      type: 'bug',
      status: 'in-progress',
      assignee: 'Cursor',
      dueDate: isoDate(0),
      createdDate: isoDate(-3),
      contextTool: 'Cursor',
      contextUpdatedAt: new Date(Date.now() - 2 * 36e5).toISOString(),
      context: `## Context

**Background**
On phones narrower than 400px the burger icon sits on top of the logo in \`Header.jsx\`.

**Constraints**
- Tailwind only, no new CSS files.
- Desktop nav must not change.

**Tried so far**
Asked Cursor: "make the header responsive" — it rewrote the whole header and broke the desktop links.

**Pick up**
Only change the flex layout below the \`sm\` breakpoint: logo left, burger right, \`gap-4\`.`,
    }),
    makeTask({
      id: 'seed-3',
      title: 'CV page layout',
      description: 'Two-column CV with timeline for experience.',
      type: 'feature',
      status: 'review',
      assignee: 'Claude',
      dueDate: isoDate(-1),
      createdDate: isoDate(-6),
    }),
    makeTask({
      id: 'seed-4',
      title: 'PRD done',
      description: 'Review PRD sections 1–7 and fill in team + identity.',
      type: 'feature',
      status: 'done',
      assignee: 'Manthan',
      dueDate: isoDate(-2),
      createdDate: isoDate(-7),
    }),
  ];
}

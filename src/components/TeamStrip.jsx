import { TEAM } from '../data.js';
import Avatar from './Avatar.jsx';

/** M7 — who is currently driving what (In Progress + Review tasks per teammate). */
export default function TeamStrip({ tasks }) {
  return (
    <div className="mb-5 flex flex-wrap gap-2">
      {TEAM.map((name) => {
        const driving = tasks.filter((t) => t.assignee === name && (t.status === 'in-progress' || t.status === 'review'));
        return (
          <div key={name} className="flex min-w-0 items-center gap-2 rounded-full bg-white py-1 pl-1 pr-3 ring-1 ring-black/5">
            <Avatar name={name} />
            <span className="text-xs font-medium text-ink">{name}</span>
            <span className="max-w-[14rem] truncate text-xs text-ink-muted">
              {driving.length ? `driving: ${driving.map((t) => t.title).join(', ')}` : 'free'}
            </span>
          </div>
        );
      })}
    </div>
  );
}

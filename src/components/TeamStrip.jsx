import { TEAM } from '../data.js';
import Avatar from './Avatar.jsx';

/** M7 — who is driving what. Compact: avatar + name + active count; titles in the tooltip. */
export default function TeamStrip({ tasks }) {
  return (
    <div className="flex flex-wrap items-center gap-3">
      {TEAM.map((name) => {
        const driving = tasks.filter((t) => t.assignee === name && (t.status === 'in-progress' || t.status === 'review'));
        return (
          <div
            key={name}
            className="flex items-center gap-1.5"
            title={driving.length ? `Driving: ${driving.map((t) => t.title).join(', ')}` : 'Free'}
          >
            <Avatar name={name} />
            <span className="text-xs font-semibold text-ink">{name}</span>
            <span className={`rounded-full px-1.5 text-[11px] font-semibold ${driving.length ? 'bg-ink text-white' : 'bg-ink/10 text-ink-muted'}`}>
              {driving.length}
            </span>
          </div>
        );
      })}
    </div>
  );
}

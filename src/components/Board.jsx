import { useState } from 'react';
import { STAGES } from '../data.js';
import TaskCard from './TaskCard.jsx';

// Each column: a very light tray + a solid pill header (clay look).
const COLUMN = {
  todo: { tray: 'bg-[#EFEBFD]/45 dark:bg-[#8C7BFF]/10', head: 'bg-pastel-lilac/85 text-night', count: 'bg-white/70 text-night' },
  'in-progress': { tray: 'bg-[#FFECE8]/45 dark:bg-[#FF6B57]/10', head: 'bg-brand-primary/90 text-white', count: 'bg-white/30 text-white' },
  review: { tray: 'bg-[#FFF2E6]/45 dark:bg-[#FFB37A]/10', head: 'bg-pastel-peach/85 text-night', count: 'bg-white/70 text-night' },
  done: { tray: 'bg-[#E7F7EF]/45 dark:bg-[#3CCB91]/10', head: 'bg-[#A9E7CB]/85 text-night', count: 'bg-white/70 text-night' },
};

export default function Board({ tasks, onOpen, onHandoff, onCopied, onMove, flashId, now }) {
  // M12 — drag cards across columns. The status dropdown in the modal still works for keyboard users.
  const [dragId, setDragId] = useState(null);
  const [overStage, setOverStage] = useState(null);

  const drop = (stageId) => (e) => {
    e.preventDefault();
    const id = e.dataTransfer.getData('text/plain') || dragId;
    if (id) onMove(id, stageId);
    setDragId(null);
    setOverStage(null);
  };

  return (
    <main className="grid grid-cols-4 gap-4">
      {STAGES.map((stage, colIndex) => {
        const columnTasks = tasks.filter((t) => t.status === stage.id);
        const isOver = overStage === stage.id && dragId && tasks.find((t) => t.id === dragId)?.status !== stage.id;
        return (
          <section
            key={stage.id}
            onDragOver={(e) => {
              e.preventDefault();
              e.dataTransfer.dropEffect = 'move';
              if (overStage !== stage.id) setOverStage(stage.id);
            }}
            onDragLeave={(e) => !e.currentTarget.contains(e.relatedTarget) && setOverStage(null)}
            onDrop={drop(stage.id)}
            className={`flex min-h-[26rem] flex-col rounded-3xl border border-edge/50 p-2.5 backdrop-blur-xl transition ${COLUMN[stage.id].tray} ${
              isOver ? 'ring-4 ring-brand-primary/30' : ''
            }`}
          >
            <header className={`mb-3 flex items-center justify-between rounded-2xl border border-edge/50 px-4 py-2.5 shadow-clay backdrop-blur-md ${COLUMN[stage.id].head}`}>
              <h2 className="font-heading text-base font-bold">{stage.label}</h2>
              <span className={`flex h-6 min-w-6 items-center justify-center rounded-full px-2 text-xs font-bold ${COLUMN[stage.id].count}`}>{columnTasks.length}</span>
            </header>
            <div className="flex flex-1 flex-col gap-3">
              {columnTasks.map((task, i) => (
                <div
                  key={task.id}
                  style={{ animationDelay: `${colIndex * 70 + i * 90}ms` }}
                  draggable
                  onDragStart={(e) => {
                    e.dataTransfer.setData('text/plain', task.id);
                    e.dataTransfer.effectAllowed = 'move';
                    setDragId(task.id);
                  }}
                  onDragEnd={() => {
                    setDragId(null);
                    setOverStage(null);
                  }}
                  className={`animate-cardin cursor-grab transition-transform active:scale-[0.98] active:cursor-grabbing ${dragId === task.id ? 'rotate-2 opacity-40' : ''}`}
                >
                  <TaskCard task={task} onOpen={onOpen} onHandoff={onHandoff} onCopied={onCopied} flash={flashId === task.id} now={now} />
                </div>
              ))}
              {columnTasks.length === 0 && (
                <p className="rounded-2xl border-2 border-dashed border-ink/15 p-4 text-center text-xs font-medium text-ink-muted">
                  {isOver ? 'Drop it here.' : 'Nothing here yet — keep vibing.'}
                </p>
              )}
            </div>
          </section>
        );
      })}
    </main>
  );
}

import { useState } from 'react';
import { STAGES } from '../data.js';
import TaskCard from './TaskCard.jsx';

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
      {STAGES.map((stage) => {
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
            className={`flex min-h-[24rem] flex-col rounded-xl p-3 ring-1 transition ${
              isOver ? 'bg-brand-primary/10 ring-2 ring-brand-primary/60' : `${stage.id === 'done' ? 'bg-due-safe/[0.05]' : 'bg-white/60'} ring-black/5`
            }`}
          >
            <header className="mb-3 flex items-center justify-between px-1">
              <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-ink-muted">{stage.label}</h2>
              <span className="rounded-full bg-surface-page px-2 py-0.5 font-mono text-xs text-ink-muted">{columnTasks.length}</span>
            </header>
            <div className="flex flex-1 flex-col gap-2">
              {columnTasks.map((task) => (
                <div
                  key={task.id}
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
                  className={`cursor-grab active:cursor-grabbing ${dragId === task.id ? 'opacity-40' : ''}`}
                >
                  <TaskCard task={task} onOpen={onOpen} onHandoff={onHandoff} onCopied={onCopied} flash={flashId === task.id} now={now} />
                </div>
              ))}
              {columnTasks.length === 0 && (
                <p className="rounded-lg border border-dashed border-ink-muted/30 p-4 text-center text-xs text-ink-muted">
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

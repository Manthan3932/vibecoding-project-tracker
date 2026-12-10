import { useState } from 'react';
import { STAGES } from '../data.js';
import TaskCard from './TaskCard.jsx';

const COLUMN_TINT = {
  todo: 'bg-pastel-lilac',
  'in-progress': 'bg-pastel-yellow',
  review: 'bg-pastel-pink',
  done: 'bg-pastel-mint',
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
            className={`flex min-h-[24rem] flex-col rounded-md p-2 transition ${
              isOver ? 'bg-brand-accent/40 outline-dashed outline-2 outline-ink' : 'bg-black/[0.03]'
            }`}
          >
            <header className="mb-3 flex items-center gap-2 px-1 pt-1">
              <span className={`h-2.5 w-2.5 rounded-full border-2 border-ink ${COLUMN_TINT[stage.id]}`} />
              <h2 className="font-heading text-sm font-bold text-ink">{stage.label}</h2>
              <span className="font-mono text-xs text-ink-muted">{columnTasks.length}</span>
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
                <p className="rounded-md border-2 border-dashed border-ink/50 p-4 text-center text-xs font-medium text-ink-muted">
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

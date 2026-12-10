import { STAGES } from '../data.js';
import TaskCard from './TaskCard.jsx';

export default function Board({ tasks, onOpen, onHandoff, onCopied, flashId, now }) {
  return (
    <main className="grid grid-cols-4 gap-4">
      {STAGES.map((stage) => {
        const columnTasks = tasks.filter((t) => t.status === stage.id);
        return (
          <section key={stage.id} className="flex min-h-[24rem] flex-col rounded-xl bg-white/60 p-3 ring-1 ring-black/5">
            <header className="mb-3 flex items-center justify-between px-1">
              <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-ink-muted">{stage.label}</h2>
              <span className="rounded-full bg-surface-page px-2 py-0.5 font-mono text-xs text-ink-muted">{columnTasks.length}</span>
            </header>
            <div className="flex flex-1 flex-col gap-2">
              {columnTasks.map((task) => (
                <TaskCard key={task.id} task={task} onOpen={onOpen} onHandoff={onHandoff} onCopied={onCopied} flash={flashId === task.id} now={now} />
              ))}
              {columnTasks.length === 0 && (
                <p className="rounded-lg border border-dashed border-ink-muted/30 p-4 text-center text-xs text-ink-muted">
                  Nothing here yet — keep vibing.
                </p>
              )}
            </div>
          </section>
        );
      })}
    </main>
  );
}

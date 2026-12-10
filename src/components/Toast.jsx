import { useEffect } from 'react';

/** Bottom-center toast with a 200 ms fade/slide (DESIGN.md §7). */
export default function Toast({ toast, onDone }) {
  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(onDone, 2600);
    return () => clearTimeout(t);
  }, [toast, onDone]);

  if (!toast) return null;
  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-6 z-50 flex justify-center">
      <div
        key={toast.id}
        role="status"
        className="animate-toast flex items-center gap-2 rounded-full bg-night px-5 ring-1 ring-white/10 py-2.5 text-sm font-semibold text-white shadow-brutal-lg"
      >
        <span className="h-2.5 w-2.5 rounded-full bg-brand-primary" />
        {toast.message}
      </div>
    </div>
  );
}

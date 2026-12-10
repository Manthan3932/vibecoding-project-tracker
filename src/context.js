// M9 task-context helpers.

export const CONTEXT_TOOLS = ['Claude', 'ChatGPT', 'Cursor', 'Lovable', 'Replit', 'Other'];

export const CONTEXT_TEMPLATE = `## Context

**Background**
What is this task and why does it matter?

**Constraints**
- Stack / files involved:
- Must not break:

**Tried so far**
Prompts or approaches already tried, and what happened.

**Pick up**
The very next step for whoever (human or AI) continues this.
`;

const STATUS_LABEL = { todo: 'To Do', 'in-progress': 'In Progress', review: 'Review', done: 'Done' };

/** M10 — serialize a task into a briefing that reads naturally when pasted into an AI chat. */
export function buildPromptContext(task) {
  const meta = [
    `- **Type:** ${task.type === 'bug' ? 'Bug' : 'Feature'}`,
    `- **Status:** ${STATUS_LABEL[task.status] ?? task.status}`,
    `- **Owner:** ${task.assignee}`,
    task.dueDate && `- **Due:** ${task.dueDate}`,
    task.contextTool && `- **Last worked on in:** ${task.contextTool}`,
  ].filter(Boolean);

  const body = (task.context ?? '').trim().replace(/^##\s*Context\s*\n+/i, '');

  return [
    `# Task: ${task.title}`,
    '',
    "You're picking up a task from my vibecoding project tracker (PromptPilot). Read the briefing below, then continue from **Pick up**.",
    '',
    ...meta,
    '',
    '## Description',
    task.description?.trim() || '_No description._',
    '',
    '## Context',
    body || '_No context written yet._',
    '',
    '---',
    'Ask me if anything is unclear before writing code.',
  ].join('\n');
}

export async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    // Fallback for browsers / frames that block the async clipboard API.
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand('copy');
    ta.remove();
    return ok;
  }
}

/** "just now", "5 min ago", "2 h ago", "3 d ago". */
export function timeAgo(iso, now = new Date()) {
  if (!iso) return null;
  const s = Math.max(0, (now - new Date(iso)) / 1000);
  if (s < 45) return 'just now';
  if (s < 3600) return `${Math.round(s / 60)} min ago`;
  if (s < 86400) return `${Math.round(s / 3600)} h ago`;
  return `${Math.round(s / 86400)} d ago`;
}

/** Tiny, safe Markdown → React-friendly blocks for the live preview (headings, bold, lists, code). */
export function renderMarkdown(md = '') {
  const esc = (t) => t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const inline = (t) =>
    esc(t)
      .replace(/`([^`]+)`/g, '<code class="rounded bg-surface-page px-1 font-mono text-[12px]">$1</code>')
      .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
      .replace(/\*([^*]+)\*/g, '<em>$1</em>');

  const out = [];
  let list = null;
  let code = null;
  for (const line of md.split('\n')) {
    if (line.trim().startsWith('```')) {
      if (code) {
        out.push(`<pre class="my-2 overflow-x-auto rounded-lg bg-ink p-3 font-mono text-[12px] text-white">${esc(code.join('\n'))}</pre>`);
        code = null;
      } else code = [];
      continue;
    }
    if (code) {
      code.push(line);
      continue;
    }
    const li = line.match(/^\s*[-*]\s+(.*)/);
    if (li) {
      (list ??= []).push(`<li>${inline(li[1])}</li>`);
      continue;
    }
    if (list) {
      out.push(`<ul class="my-1 list-disc pl-5">${list.join('')}</ul>`);
      list = null;
    }
    const h = line.match(/^(#{1,3})\s+(.*)/);
    if (h) out.push(`<p class="mt-2 font-heading text-[15px] font-semibold text-ink">${inline(h[2])}</p>`);
    else if (line.trim()) out.push(`<p class="my-1">${inline(line)}</p>`);
  }
  if (list) out.push(`<ul class="my-1 list-disc pl-5">${list.join('')}</ul>`);
  if (code) out.push(`<pre class="my-2 rounded-lg bg-ink p-3 font-mono text-[12px] text-white">${esc(code.join('\n'))}</pre>`);
  return out.join('');
}

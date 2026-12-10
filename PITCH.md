# PromptPilot — 5-minute pitch

**Tagline:** Every task remembers the prompt that built it.
**By:** Manthan Makwana (@Manthan3932) · with AI teammates Claude, Cursor and ChatGPT

---

## 0:00 — The problem (30 s)

> "Two days ago an AI wrote me perfect code. Today I need to change it — and I have no idea what prompt I used. Sound familiar?
> As vibecoders we lose two things: track of our **tasks**, and track of our **prompts**. Jira is overkill and doesn't know what a prompt is. So I built PromptPilot."

## 0:30 — The board (45 s) · *show the screen*

- Four columns: To Do → In Progress → Review → Done.
- **Green stripe ✦ = feature, pink stripe 🐞 = bug** — you see the type at a glance.
- **Due-date tint** updates on its own: calm green, amber under 24 h, red when overdue, grey when done.
- **Owner avatars** — me, Claude, Cursor, ChatGPT. The strip on top shows who's driving what.

## 1:15 — Hand off (30 s) · *live*

- On "Fix mobile nav overlap" pick **Hand off to… → Claude**. Card pulses, toast: *"Handed off to Claude. They've got it."*

## 1:45 — The hero moment: Context + Copy (60 s) · *live*

1. Open **"CV page layout"**. Show the **Context** field: Background / Constraints / Tried so far / Pick up — with live Markdown preview, AI tool and "last updated" time.
2. Click **Copy Context** → toast *"Context copied. Paste it into your AI."*
3. Paste into Claude/ChatGPT → it reads like a real briefing and the AI continues exactly where I stopped.

> "The prompt history lives *with* the task. No more starting from zero."

## 2:45 — Secret sauce: Pilot Mode (60 s) · *live*

- Press **P**. PromptPilot ranks every open task — overdue first, then work already in flight, bugs slightly ahead — and spotlights **one** task with *why now*, its briefing and a **Copy Context** button.
- Arrow keys fly through the queue. **Move to Done →** plays a little landing chime.
- Also: **drag cards** between columns, **N** for a new task.

> "When I sit down at 11 pm, I don't want a board. I want to know what to prompt next. That's Pilot Mode."

## 3:45 — Deliverables + wrap (30 s)

- The **Final deliverables** bar pins Presentation, Demo, Report, Documentation — the dot turns green when a link is in.
- Zero backend: everything persists in localStorage, deployed on Vercel.

> "PromptPilot: every task remembers the prompt that built it. Thank you!"

---

### Demo checklist (before going on stage)

- [ ] Open the deployed URL in a fresh browser (clean localStorage → demo board loads).
- [ ] Have a Claude/ChatGPT tab open, empty chat, ready to paste.
- [ ] Sound on (landing chime).
- [ ] Paste the demo URL into the **Demo** deliverable card live.

# PromptPilot — Design

**Status:** Filled in by Manthan Makwana (@Manthan3932) · `design-done`.

**Why this file exists.** This tracker is your tool. It should look like *your* tool — not a generic Kanban with default Tailwind blue. Every token below is already in `tailwind.config.js`.

---

## 1. Mood / vibe

**A calm night-shift cockpit: focused and quiet, with one warm signal light telling you what to do next.**

References that capture the vibe:

- Linear's issue board: dense, calm, keyboard-first.
- Raycast: violet-on-ink branding, a single strong accent.
- A pilot's checklist: labels in monospace, status as small lights.

Anti-references — what we are explicitly **not** trying to look like:

- Trello's default blue, or any "corporate dashboard" with heavy shadows and gradients.

## 2. Color palette

### Brand

| Token | Hex | Where it shows up |
|---|---|---|
| `brand-primary` | `#5B3DF5` | Header wordmark, "+" button, focus rings |
| `brand-accent` | `#F5A524` | Highlights, the "copy" moment, Pilot Mode spotlight |
| `surface-page` | `#F4F2FA` | Page background |
| `surface-card` | `#FFFFFF` | Card background |
| `text-primary` | `#1C1733` | Body text |
| `text-muted` | `#6E6A85` | Captions, dates, counts |

### Task type (M6 `tag-style`)

| Token | Hex | When used |
|---|---|---|
| `type-feature` | `#0E9F8E` | Cards tagged `feature` (left accent stripe + ✦ spark icon) |
| `type-bug` | `#D6457A` | Cards tagged `bug` (left accent stripe + bug icon) |

### Due-date states (M8 `due-tint`)

| Token | Hex | When used |
|---|---|---|
| `due-safe` | `#3E9B6A` | More than 2 days out (also: no due date or 1–2 days out stays calm) |
| `due-warning` | `#E8930C` | Less than 24 hours |
| `due-overdue` | `#D92D20` | Past due |
| `due-neutral` | `#A3A0B5` | Done (overrides date) |

## 3. Typography

| Role | Font | Why |
|---|---|---|
| Heading | Space Grotesk | Slightly technical and quirky, so the tool feels made by a vibecoder, not a bank. |
| Body | Inter | Highly legible at 12–14 px on dense cards. |
| Monospace (tags, badges, code) | JetBrains Mono | Task IDs, badges and prompt context read like code, because they are. |

Sizes: page title 24 px semibold · section header 12 px semibold uppercase mono · card title 14 px medium · body 14 px · caption 12 px muted.

## 4. Component principles

- **Cards:** White, 1 px border, a 4 px left stripe in the task-type color; the due-state shows as a soft tinted ring, shadow only on hover.
- **Buttons:** Solid brand-primary fill for the one main action, quiet ghost buttons for everything else, rounded-lg, never a gradient.
- **Modal:** Centered, max-w-2xl, ink backdrop at 50 % opacity with a light blur; two columns so the Context field gets real space.
- **Empty states:** Dashed border, muted text, a short encouraging line — never sad.
- **Drag affordance:** Cards can be dragged between columns (secret sauce); the target column glows violet while hovered. The status dropdown still works for keyboard users.

## 5. Voice / microcopy

| Where | Text |
|---|---|
| "+" button label | "+ New task" |
| Empty column placeholder | "Nothing here yet — keep vibing." |
| Toast after "Copy Context" | "Context copied. Paste it into your AI." |
| Confirm-delete message | "Delete this task? This can't be undone." |
| Handoff toast (M7 `task-owner`) | "Handed off to {name}. They've got it." |

## 6. Logo / wordmark

- **Product name:** PromptPilot (matches PRD §11)
- **Wordmark style:** "Prompt" in text-primary + "Pilot" in brand-primary, Space Grotesk semibold, with a small amber dot as the signal light.

## 7. Out of scope (this hackathon)

- A dark mode toggle. Light mode only.
- Multiple themes.
- Animations beyond short fades / slides on toasts and the Pilot Mode spotlight.
- A custom icon set — inline SVG icons only.

---

*DESIGN.md version: PromptPilot v1*

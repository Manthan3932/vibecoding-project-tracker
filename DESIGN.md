# PromptPilot — Design

**Status:** Filled in by Manthan Makwana (@Manthan3932) · `design-done` · v2 theme "Neo-brutal" chosen after the build.

**Why this file exists.** This tracker is your tool. It should look like *your* tool — not a generic Kanban with default Tailwind blue. Every token below is already in `tailwind.config.js`.

---

## 1. Mood / vibe

**A friendly paper notebook with a bold marker: cream pages, thick black outlines, one coral highlight on what matters.**

References that capture the vibe:

- Neo-brutalist dashboards on Behance (flat pastels, hard offset shadows).
- Gumroad / Figma community UI: playful, honest borders, no gradients.
- A sticky-note wall: each card reads at a glance.

Anti-references — what we are explicitly **not** trying to look like:

- Trello's default blue, or any "corporate dashboard" with soft blurry shadows and gradients.
- Mental overload: no more than one tag row and one footer row per card.

## 2. Color palette

### Brand

| Token | Hex | Where it shows up |
|---|---|---|
| `brand-primary` | `#FF6B4A` (coral) | "Pilot" wordmark sticker, "+ New task" button |
| `brand-accent` | `#FFE45C` (yellow) | Focus rings, toast, Pilot key, the "copy" moment |
| `surface-page` | `#FFF4E0` (cream, dotted grid) | Page background |
| `surface-card` | `#FFFFFF` | Card background |
| `text-primary` / borders | `#111111` | Body text and every 2 px outline |
| `text-muted` | `#5C5648` | Captions, dates, counts |
| Hard shadow | `2–5px 2–5px 0 #111` | Cards, buttons, modal (`shadow-brutal*`) |

Pastels (`pastel-*`): mint `#B8F2D0`, pink `#FFC2D9`, yellow `#FFE45C`, lilac `#D7C8FF` — used for tags and column dots only.

### Task type (M6 `tag-style`)

| Token | Hex | When used |
|---|---|---|
| `feature` | `#13A35E` | 6 px left stripe + mint "✦ Feature" pill |
| `bug` | `#E8356F` | 6 px left stripe + pink "Bug" pill with bug icon |

### Due-date states (M8 `due-tint`)

| State | Card | Chip |
|---|---|---|
| More than 24 h | white | mint "in 5d" |
| Less than 24 h | soft yellow | yellow "due today" |
| Past due | soft coral | red "⚠ 2d overdue" |
| Done | stone, faded | plain date, title struck through |

## 3. Typography

| Role | Font | Why |
|---|---|---|
| Heading | Space Grotesk | Quirky and bold; fits the sticker wordmark. |
| Body | Inter | Highly legible at 11–14 px on dense cards. |
| Monospace | JetBrains Mono | Counts, IDs and prompt context read like code. |

## 4. Component principles

- **Cards:** three rows only — title · tags (type + due) · footer (owner photo + name | Context + hand-off icon). 2 px black border, small hard shadow that grows on hover.
- **Avatars:** GitHub profile photo per teammate, falling back to coloured initials if it fails to load.
- **Columns:** no box, just a faint tray with a coloured dot, the name and the count.
- **Buttons:** black or coral fill, 2 px border, hard shadow; press = shadow disappears.
- **Modal:** cream sheet, 2 px border, 8 px hard shadow; two columns so Context gets real space.
- **Deliverables:** one slim row of four link slots; a slot turns mint when filled.
- **Drag affordance:** target column turns yellow with a dashed outline.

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
- **Wordmark style:** "Prompt" in black + "Pilot" on a slightly tilted coral sticker with a black border, plus a small yellow signal dot.

## 7. Out of scope (this hackathon)

- A dark mode toggle. Light mode only.
- Multiple switchable themes.
- Animations beyond short toasts, the hand-off wiggle and the Pilot Mode spotlight.

---

*DESIGN.md version: PromptPilot v2 (Neo-brutal)*

# PromptPilot — Design

**Status:** Filled in by Manthan Makwana (@Manthan3932) · `design-done` · v3 theme "Glass clay", chosen after trying Neo-brutal.

**Why this file exists.** This tracker is your tool. It should look like *your* tool — not a generic Kanban with default Tailwind blue. Every token below is already in `tailwind.config.js`.

---

## 1. Mood / vibe

**Premium and calm: frosted glass panels floating over soft colour glows, with one warm coral action.**

References that capture the vibe:

- Soft "clay" project-management dashboards on Behance (pastel column pills, rounded white cards).
- Apple's glassmorphism (frosted, translucent layers with a light border).
- Linear: one strong action colour, everything else quiet.

Anti-references — what we are explicitly **not** trying to look like:

- Trello's default blue, or a flat corporate dashboard.
- Mental overload: each card has one tag row, a title, one line of description and one footer row.

## 2. Color palette

### Brand

| Token | Hex | Where it shows up |
|---|---|---|
| `brand-primary` | `#FF6B57` (coral) | Logo tile, "+ Add task", In Progress header, Copy Context in the modal, overdue chip |
| `brand-accent` | `#FFD66B` (butter) | Highlights |
| Page background | `#EEF0F8` + four blurred glows (coral, lilac, mint, sky) | Behind the glass panel |
| Glass panel | `white / 35 %` + `backdrop-blur-2xl` + `white / 60 %` border | The app frame |
| Cards | `white / 65 %` + `backdrop-blur-md` | Task cards, deliverable slots |
| `text-primary` | `#1E2235` | Body text |
| `text-muted` | `#6B7088` | Descriptions, dates, counts |

Column pills: To Do lilac `#DED7FA`, In Progress coral `#FF6B57`, Review peach `#FFDCC2`, Done mint `#A9E7CB`, each over a matching 45 % tray.

### Task type (M6 `tag-style`)

| Token | Hex | When used |
|---|---|---|
| `feature` | `#25A86F` on mint `#C9F0DE` | "✦ Feature" pill at the top of the card |
| `bug` | `#EE5A6F` on pink `#FFD6DC` | "Bug" pill with bug icon |

### Due-date states (M8 `due-tint`)

| State | Card | Chip |
|---|---|---|
| More than 24 h | clear glass | mint "in 5d" |
| Less than 24 h | warm yellow glass | butter "due today" |
| Past due | soft coral glass | coral "⚠ 2d overdue" |
| Done | faded glass | plain date, title struck through |

## 3. Typography

| Role | Font | Why |
|---|---|---|
| Heading | Space Grotesk | Friendly and modern; strong wordmark. |
| Body | Inter | Highly legible at 11–15 px on dense cards. |
| Monospace | JetBrains Mono | Shortcuts (P, N) and prompt context. |

## 4. Component principles

- **Header:** coral logo tile + "PromptPilot" + tagline; team photos, Pilot Mode and "+ Add task" on the right. No sidebar.
- **Cards:** rounded-2xl frosted glass. Row 1: type pill + due chip. Row 2: bold title + one-line description. Row 3: owner photo + name, then round Copy Context and hand-off buttons.
- **Motion:** cards fade up one after another on load; on hover they lift and tilt slightly; the hand-off icon spins; a handed-off card wiggles.
- **Avatars:** GitHub profile photos with a white ring, falling back to coloured initials.
- **Modal:** frosted white glass, rounded-3xl, two columns so Context gets real space.
- **Deliverables:** one row of four glass link slots; a slot turns mint when filled.

## 5. Voice / microcopy

| Where | Text |
|---|---|
| Main button label | "+ Add task" |
| Empty column placeholder | "Nothing here yet — keep vibing." |
| Toast after "Copy Context" | "Context copied. Paste it into your AI." |
| Confirm-delete message | "Delete this task? This can't be undone." |
| Handoff toast (M7 `task-owner`) | "Handed off to {name}. They've got it." |

## 6. Logo / wordmark

- **Product name:** PromptPilot (matches PRD §11)
- **Wordmark style:** a coral rounded tile with a white check mark, next to "PromptPilot" in Space Grotesk bold.

## 7. Out of scope (this hackathon)

- A dark mode toggle. Light mode only.
- Multiple switchable themes.

---

*DESIGN.md version: PromptPilot v3 (Glass clay)*

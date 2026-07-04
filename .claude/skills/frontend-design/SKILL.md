---
name: frontend-design
description: Design system rules for building UI in this project — typography scale, spacing grid, color tokens, and component patterns. Use whenever creating or modifying any component, page, layout, or style.
---

# Frontend Design System

Follow these rules for ALL UI work in this project. When a value isn't covered here, derive it from the systems below — never invent one-off values.

## Typography

Use a modular scale (1.25 ratio, 16px base). Only these sizes, defined as CSS custom properties:

```css
--text-xs:   0.75rem;   /* 12px — captions, labels, badges */
--text-sm:   0.875rem;  /* 14px — secondary text, form hints */
--text-base: 1rem;      /* 16px — body text (default) */
--text-lg:   1.25rem;   /* 20px — lead paragraphs, card titles */
--text-xl:   1.563rem;  /* 25px — section headings (h3) */
--text-2xl:  1.953rem;  /* 31px — page headings (h2) */
--text-3xl:  2.441rem;  /* 39px — hero headings (h1) */
```

Rules:
- Max two font families: one for headings/UI, one optional mono for code/data.
- Line height: 1.5 for body, 1.2 for headings, 1.4 for UI elements.
- Font weights: 400 (body), 500 (UI/buttons/labels), 600 (headings). Never 700+ except hero text.
- Letter-spacing: `-0.02em` on headings ≥ `--text-xl`; never track out body text.
- Body text max line length: 65–75 characters (`max-width: 65ch`).

## Spacing

8px base grid. Only these values (as `--space-*` tokens or Tailwind equivalents):

```
4px (0.5) · 8px (1) · 12px (1.5) · 16px (2) · 24px (3) · 32px (4) · 48px (6) · 64px (8) · 96px (12)
```

Rules:
- Padding inside components: 12–16px (compact), 24px (comfortable).
- Gap between related items: 8–16px. Between sections: 48–96px.
- Vertical rhythm: space BETWEEN sections must be larger than space WITHIN them, always.
- Never use margin and padding to achieve the same gap — pick one (prefer `gap` in flex/grid).

## Color

All colors come from tokens. **No raw hex codes in component code — ever.**

```css
/* Neutrals — one scale, used for 90% of the UI */
--neutral-50:  #fafafa;  /* page background */
--neutral-100: #f4f4f5;  /* card/surface background */
--neutral-200: #e4e4e7;  /* borders, dividers */
--neutral-400: #a1a1aa;  /* placeholder, disabled text */
--neutral-600: #52525b;  /* secondary text */
--neutral-900: #18181b;  /* primary text, headings */

/* Primary — actions, links, focus */
--primary-600: #4f46e5;  /* default button/link */
--primary-700: #4338ca;  /* hover */
--primary-100: #e0e7ff;  /* subtle backgrounds, selected states */

/* Accent — use sparingly: one highlight per view, max */
--accent-500:  #f59e0b;

/* Semantic */
--success-600: #16a34a;
--danger-600:  #dc2626;
```

Rules:
- Text on background must meet WCAG AA (4.5:1 body, 3:1 large text).
- Primary color appears in at most 10% of any screen — it marks actions, not decoration.
- Dark mode: swap the neutral scale, don't just invert. Surfaces get lighter as they elevate.

## Component patterns

**Buttons** — every button defines all five states: default, hover, active, focus-visible (2px ring, `--primary-600`, 2px offset), disabled (50% opacity, `cursor: not-allowed`). Heights: 32px (sm), 40px (md), 48px (lg). Border-radius: 8px. Never a button without a focus state.

**Cards** — structure: optional media → 16–24px padded body (title `--text-lg`, meta `--text-sm` in `--neutral-600`, body text) → optional footer separated by a `--neutral-200` border. Elevation via ONE of border or shadow, not both. Shadow: `0 1px 3px rgb(0 0 0 / 0.08)` max at rest.

**Forms** — label above input (never placeholder-as-label), `--text-sm` weight 500. Input height 40px, radius 8px, `--neutral-200` border, focus ring matching buttons. Error state: `--danger-600` border + message below at `--text-sm`. Group related fields with 16px gap, sections with 32px.

**Motion (framer-motion)** — durations 150–250ms for micro-interactions, 300–400ms for layout/page transitions. Ease: `easeOut` for entrances, `easeIn` for exits. Animate `opacity` and `transform` only. Respect `prefers-reduced-motion`. Never animate on every render — entrance animations run once.

## Avoid the generic AI aesthetic

- **No purple-to-blue gradients on everything.** Gradients only when intentional, subtle (< 15% lightness shift), and used once per view.
- **No glassmorphism by default** (backdrop-blur cards on gradient backgrounds).
- **No emoji as icons.** Use a real icon set (lucide-react), one set consistently, 16/20/24px sizes.
- **No centered-everything layouts.** Left-align text content; center only heroes and empty states.
- **No excessive rounding.** Radius: 8px for controls, 12px for cards, 16px max. Never `rounded-full` on rectangles.
- **No drop shadows as decoration.** Shadows communicate elevation only.
- **Real content over lorem ipsum** — write plausible domain-specific copy in examples.
- Whitespace does the visual work — reach for spacing before boxes, borders, and backgrounds.
- Establish hierarchy through size + weight + color, not decoration.

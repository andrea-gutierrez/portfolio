---
name: Maribel Andrea Gutierrez Portfolio
description: A technical, assured portfolio system grounded in ink navy and botanical mint.
colors:
  ink-navy: "#101c2a"
  warm-ivory: "#f4f0e7"
  muted-blue-gray: "#c1cdd7"
  botanical-mint: "#b3e0c8"
  mint-hover: "#c9eedb"
  slate-divider: "#425768"
  deep-teal-glow: "#223b47"
  mist-blue: "#bed6e4"
  rich-mint: "#9ccfb5"
  botanical-green: "#245844"
  deep-green: "#183d30"
  light-sage-gray: "#c6cfcb"
  sage-gray: "#6c8077"
  pale-sage: "#e3eee7"
typography:
  display:
    fontFamily: "Manrope, system-ui, sans-serif"
    fontSize: "clamp(2.5rem, 7vw, 6rem)"
    fontWeight: 750
    lineHeight: 1.03
    letterSpacing: "-0.04em"
  introduction:
    fontFamily: "Manrope, system-ui, sans-serif"
    fontSize: "clamp(1.2rem, 2.2vw, 1.7rem)"
    fontWeight: 550
    lineHeight: 1.35
  headline:
    fontFamily: "Manrope, system-ui, sans-serif"
    fontSize: "clamp(1.45rem, 3.2vw, 2.8rem)"
    fontWeight: 580
    lineHeight: 1.2
    letterSpacing: "-0.025em"
  section-heading:
    fontFamily: "Manrope, system-ui, sans-serif"
    fontSize: "clamp(1.75rem, 3.5vw, 2.75rem)"
    fontWeight: 750
    lineHeight: 1.2
    letterSpacing: "-0.025em"
  title:
    fontFamily: "Manrope, system-ui, sans-serif"
    fontSize: "clamp(1.125rem, 2vw, 1.375rem)"
    fontWeight: 650
  body:
    fontFamily: "Manrope, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.7
  label:
    fontFamily: "Manrope, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 700
  action:
    fontFamily: "Manrope, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 750
  recovery-heading:
    fontFamily: "Manrope, system-ui, sans-serif"
    fontSize: "clamp(1.75rem, 5vw, 3.5rem)"
    fontWeight: 700
    lineHeight: 1.12
    letterSpacing: "-0.03em"
rounded:
  sm: "0.25rem"
components:
  primary-link:
    backgroundColor: "{colors.botanical-mint}"
    textColor: "{colors.ink-navy}"
    typography: "{typography.action}"
    rounded: "{rounded.sm}"
    padding: "0.65rem 1.125rem"
  language-button:
    backgroundColor: "transparent"
    textColor: "{colors.muted-blue-gray}"
    typography: "{typography.label}"
    rounded: "{rounded.sm}"
    padding: "0.25rem 0.65rem"
---

# Design System: Maribel Andrea Gutierrez Portfolio

## Overview

**Creative North Star: "The Engineer's Field Notes"**

The system pairs a technical, assured voice with a compact, practical visual vocabulary. Ink navy and warm ivory trade roles as canvas and reading color across themes. Blue-gray tones support the reading hierarchy, while botanical mint marks the main LinkedIn action in both themes.

The page uses generous open space and a single broad content frame. Manrope's variable weight range supports a clear progression from the oversized introduction to the supporting biography. The overall effect is restrained and clear, with confidence expressed through scale, contrast, and a tactile primary action.

**Key Characteristics:**
- Ink-navy canvas with a subtle teal glow in dark mode and warm ivory with a pale sage glow in light mode.
- High-contrast primary text with blue-gray supporting copy in both themes.
- Botanical mint reserved for active and actionable elements.
- Spacious, single-frame composition that stacks cleanly on narrow screens.

## Colors

The palette is ink navy and botanical mint, balanced by warm ivory and cool blue-gray neutrals.

`src/styles.css` is the source of truth for interface colors. Change a `--palette-*` value to update that tone wherever it is assigned. Change a `--color-*` assignment to update one interface role. Components consume the role variables. The root follows the system color scheme until the visitor switches themes with the sun or moon button beside the language picker. The browser stores the manual choice and the shared roles resolve against the selected scheme. The standalone `public/favicon.svg` uses ink navy and botanical mint directly.

| Role | Dark | Light |
| --- | --- | --- |
| `--color-background` / `--color-text` | Ink navy / warm ivory | Warm ivory / ink navy |
| `--color-text-muted` | Muted blue-gray | Slate |
| `--color-accent` / `--color-accent-hover` | Botanical mint / pale mint | Botanical green / deep green |
| `--color-action-background` / `--color-action-text` | Botanical mint / ink navy | Botanical mint / ink navy |
| `--color-action-hover` / `--color-action-border` | Pale mint / transparent | Rich mint / botanical green |
| `--color-focus` | Botanical mint | Botanical green |
| `--color-selection-background` / `--color-selection-text` | Botanical mint / ink navy | Botanical mint / ink navy |
| `--color-divider` / `--color-control-border` | Slate / slate | Light sage gray / sage gray |
| `--color-section-marker` | Mist blue | Deep teal |
| `--color-hero-glow` | Deep teal | Pale sage |

**The Mint Is Signal Rule.** Reserve mint for interactive emphasis. Use action roles for filled links or buttons, accent roles for links and active controls on the canvas, and the shared outline for keyboard focus. Use the divider for decorative separation and the control border where an outline identifies a control.

## Typography

**Display Font:** Manrope (with system-ui, sans-serif fallback)  
**Body Font:** Manrope (with system-ui, sans-serif fallback)  
**Label/Mono Font:** Manrope; no separate monospace face is used.

**Character:** Manrope's variable weight range creates a technical, assured hierarchy without introducing a second type family. Large, tightly tracked display text is balanced by readable body copy with open leading.

### Hierarchy
- **Display** (750, clamp(2.5rem, 7vw, 6rem), line-height 1.03, letter-spacing -0.04em): The owner's name is the main visual anchor.
- **Introduction** (550, clamp(1.2rem, 2.2vw, 1.7rem), line-height 1.35): The greeting sits above the name in a quieter blue-gray voice.
- **Headline** (580, clamp(1.45rem, 3.2vw, 2.8rem), line-height 1.2, letter-spacing -0.025em): The professional role uses this scale.
- **Section heading** (750, clamp(1.75rem, 3.5vw, 2.75rem), line-height 1.2, letter-spacing -0.025em): Each main section begins with a heading in the primary text color and a short decorative rule above it.
- **Title** (650, clamp(1.125rem, 2vw, 1.375rem)): The hero tagline and each highlight title use this scale.
- **Body** (400, 1rem, line-height 1.7, max-width 64ch): The biography remains a readable measure beside the primary action.
- **Label** (700, 0.875rem): Language abbreviations are compact and clearly interactive.
- **Recovery heading** (700, clamp(1.75rem, 5vw, 3.5rem), line-height 1.12): The 404 uses a separate heading scale suited to its narrow frame.

**The Headline-First Rule.** Keep the name as the strongest typographic element; supporting copy must remain visibly subordinate.

## Layout

The header, hero, and highlights share a centered frame capped at `75rem` and a horizontal gutter of `clamp(1.25rem, 6vw, 6rem)`. The header stays in normal page flow. The hero follows its content height. LinkedIn sits below the biography through `64rem` and alongside it on wider screens.

Spacing is fluid at the page and section level. Use the existing `clamp()` ranges for outer padding, hero content, and section gaps rather than imposing a fixed spacing grid.

## Elevation & Depth

The system is flat, with tonal contrast. It uses no box shadows. Depth comes from the radial hero glow, text contrast, and a thin divider between the main introduction and supporting details.

**The Flat Canvas Rule.** Preserve the flat surface treatment; use the existing background gradient and divider to distinguish regions.

## Shapes

Interactive elements use a restrained `0.25rem` corner radius. The selected language has a thin rectangular outline; the LinkedIn action is a solid mint rectangle. The page's content is separated by a one-pixel rule rather than card borders. No pill shapes or clipped geometry appear in the current system.

## Components

### Primary Link
- **Character:** Restrained and clear, with a confident, tactile action surface.
- **Shape:** Compact corners (`0.25rem`).
- **Color:** Botanical mint background with ink-navy text and a botanical green border in light mode.
- **Size:** At least `3rem` high, with `0.65rem 1.125rem` padding.
- **Hover / Focus:** Hover changes the mint fill and underlines the label. Keyboard focus uses the shared `2px` outline with a `4px` offset.

### Language Switcher
- **Character:** Quiet utility control with a clear selected state.
- **Shape:** Two compact buttons with `2.75rem` minimum inline and block sizes.
- **Color:** Inactive labels use the secondary text color. The selected label and its border use the theme accent.
- **Hover / Focus:** Hover applies the primary text color. Keyboard focus uses the shared `2px` outline with a `4px` offset.
- **Behavior:** The selected language is exposed with `aria-pressed`. The group label follows the active language, and forced-colors mode underlines the selected label.

### Section Navigation

Above `40rem`, section links sit alongside the language switcher. At `40rem` or less, an icon button opens the links below the utility row and the language switcher stays visible. The current section link uses the theme accent and an underline, with `aria-current="location"` for assistive technology. The skip action comes first in keyboard order.

### Hero Frame
- **Character:** Open and content-led rather than card-based.
- **Structure:** A bounded single frame with fluid vertical padding.
- **Responsive behavior:** The details use one column through `64rem` and place the action alongside the biography above that width.

### Professional Highlights

The highlights use a plain list with a divider above each item. The years of experience heading uses a heavier weight. The list uses two columns above `40rem` and one column at narrower widths. Descriptions use the same line height as the hero biography.

### Professional Experience

Dates sit under each company through `64rem` and in a separate column on wider screens. Role names use a heavier weight, and the LinkedIn link shares the hero link's hover treatment.

### Technical Expertise

The Angular specialization uses the title scale and a wrapping list of technologies inside the existing divider lines.

### 404 Recovery

The recovery page uses a `58rem` frame with a localized heading and an underlined link in the theme accent at least `2.75rem` high. Opening the 404 focuses its heading. Activating the return link focuses the main heading of the matching language version of the portfolio.

**The Clear Action Rule.** Use mint fill for the primary link and the theme accent for the selected language outline.

## Do's and Don'ts

### Do:
- **Do** use Manrope with the documented system sans-serif fallback.
- **Do** use the theme text roles for the primary and secondary reading hierarchy.
- **Do** reserve botanical mint for active or actionable states.
- **Do** preserve the `75rem` content-frame maximum and give side-by-side content enough room to remain readable.
- **Do** retain visible keyboard focus outlines on buttons and links.

### Don't:
- **Don't** add shadows to the flat system.
- **Don't** replace the rectangular `0.25rem` corners with pill shapes.
- **Don't** use mint as a broad background wash; it currently serves as a focused accent.

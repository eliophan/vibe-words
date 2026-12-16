---
term: "OKLCH"
slug: oklch
aliases: ["oklch()", "perceptually uniform color"]
fields: [frontend-ui]
topics: [css, color, design-system]
level: intermediate
short_definition: "A modern CSS color model using perceptual lightness (L), chroma (C), and hue (H) so equal lightness values look equally bright."
example_prompt: "Define the design-system accent ramp in `oklch()` (for example `oklch(0.62 0.16 250)`) so switching hue across status badges keeps perceived brightness and WCAG text contrast predictable."
vague_phrases:
  - "HSL yellow looks blindingly bright compared to HSL blue at the exact same 50% lightness"
  - "build a color palette where every hue has consistent readability and contrast"
  - "modern CSS color space for smooth gradients without muddy gray midpoints"
ai_mistake: "An AI generates status colors in HSL at identical 50% lightness, leaving yellow badges unreadable with white text while blue badges look overly dark."
related: [color-palette, design-tokens, accessibility]
sources:
  - title: "MDN Web Docs — oklch()"
    url: "https://developer.mozilla.org/en-US/docs/Web/CSS/color_value/oklch"
    supports: "The CSS oklch() functional notation represents colors by perceived lightness (L), chroma (C), and hue angle (H), matching human brightness perception more accurately than HSL."
updated: 2026-12-16
---

## Explanation
OKLCH is a perceptually uniform CSS color format (`oklch(L C H)`) built around three intuitive knobs: **L** (perceived lightness, 0 to 1), **C** (chroma/saturation intensity), and **H** (hue angle, 0–360°). Unlike HSL—where `hsl(60, 100%, 50%)` yellow looks vastly brighter than `hsl(240, 100%, 50%)` blue—two OKLCH colors with the same `L` value actually read at the same visual brightness and keep text contrast consistent. Think of a calibrated volume knob where "5" always sounds equally loud whether you play a flute or a bass drum.

## Why it exists
HSL was designed for 1970s RGB math, not human vision, so programmatically generating dark-mode palettes, hover states, or multi-hue charts in HSL produces unpredictable contrast failures and muddy gradients. OKLCH makes systematic palette math reliable.

## Where the name comes from
OK stands for Oklab (the perceptual color space created by Björn Ottosson), and LCH stands for Lightness, Chroma, and Hue.

## When prompting AI
Ask for design-system tokens and dynamic color scales in `oklch()`, keeping `L` fixed across sibling semantic accents (info, success, warning, error) so white or dark text maintains consistent WCAG contrast on every badge.

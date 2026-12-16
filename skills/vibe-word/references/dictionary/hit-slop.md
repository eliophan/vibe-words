---
term: "hit slop"
slug: hit-slop
aliases: ["hitSlop", "expanded tap area", "touch target padding"]
fields: [frontend-ui]
topics: [mobile, interaction, accessibility]
level: beginner
short_definition: "Expanding an interactive icon or link's clickable/tappable area invisibly outside its visual bounds so small controls stay easy to tap without distorting layout."
example_prompt: "Keep the 16px close icon visually compact in the toast header, but add 14px hit slop (invisible 44x44px tap area) around the button so mobile users never miss it."
vague_phrases:
  - "the tiny X close icon is visually right but super frustrating to tap on a phone"
  - "make a small button easier to click without making the icon itself look huge"
  - "invisibly extend the clickable hitbox around a compact icon button"
ai_mistake: "An AI either leaves a 16x16px icon button with a tiny 16x16px tap target or bloats visible padding and breaks the visual alignment of the header."
related: [touch-target, accessibility, optical-center]
sources:
  - title: "React Native Docs — Pressable (hitSlop)"
    url: "https://reactnative.dev/docs/pressable"
    supports: "hitSlop sets additional distance outside an element's visual bounds in which presses are still detected."
updated: 2026-12-16
---

## Explanation
Hit slop invisibly extends the clickable or tappable region around a compact control—like a 16px close icon, checkbox, or inline info badge—out to a comfortable 44×44px target without changing its visual size or pushing neighboring elements out of alignment. In React Native it is a built-in `hitSlop` prop; on the web it is done with negative margins plus padding or an expanded `::after` pseudo-element. Think of a tiny light switch mounted inside a slightly recessed wall plate that still toggles if your thumb lands anywhere near the edge.

## Why it exists
Visual design often calls for crisp, compact 16–20px icons, yet human fingertips need ~44px touch targets to avoid frustrating mis-taps. Decoupling visual size from hit area gives you both clean typography and effortless ergonomics.

## Where the name comes from
Hit refers to a pointer/touch hit-test, and slop means generous extra margin around the exact visual boundary.

## When prompting AI
Ask for at least a 44×44px hit area via `hitSlop` (React Native) or an expanded `::after` pseudo-element (CSS) on compact icons, and make sure expanded hit zones on neighboring buttons do not overlap each other.

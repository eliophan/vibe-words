---
term: "neumorphism"
slug: neumorphism
aliases: ["soft UI", "neumorphic design", "neumorphic"]
fields: ["frontend-ui"]
topics: ["visual-style", "color-and-depth"]
level: beginner
short_definition: "A visual style where elements look softly pressed into or raised out of a background of the same color."
example_prompt: "Restyle the buttons in Controls.tsx with neumorphism: same #e0e5ec color as the page, one light shadow top-left and one dark shadow bottom-right, and an inset shadow while pressed. Keep a visible focus ring for keyboard users."
vague_phrases:
  - "soft buttons that look pushed out of the page"
  - "make the cards look embossed"
ai_mistake: "An AI may use the same shadow for every state, so a pressed button looks like an idle one, and it may drop the focus outline that keyboard users need."
related: ["skeuomorphism", "flat-design", "glassmorphism", "high-contrast"]
sources:
  - title: "Wikipedia: Neumorphism"
    url: "https://en.wikipedia.org/wiki/Neumorphism"
    supports: "Describes a soft, light look where elements appear to protrude from or dent into the background, sits between skeuomorphism and flat design, and the term was coined by Jason Kelly in 2019 as a mix of neo and skeuomorphism."
status: reviewed
updated: 2026-12-15
---

## Explanation
Picture a sheet of soft clay. You press a button shape into it, or pull one out. The clay and the button are the same material and the same color. Neumorphism does this on screen: elements share the background color and use a light and a dark shadow to look raised or pushed in.

## Why it exists
Flat design removed depth, which made buttons hard to tell from plain shapes. Skeuomorphism brought depth back by copying real objects, but it looked heavy. Neumorphism is a middle path: some depth, no decoration. Because elements and background share one color, the edges are faint, so contrast is its weak point.

## Where the name comes from
Wikipedia says the term was coined by Jason Kelly in 2019, as a portmanteau of "neo" and "skeuomorphism". It presents the style as a partial revival of skeuomorphism.

## When prompting AI
Name the base color and the two shadows, and ask for a different look for the pressed state. Add accessibility limits: a visible focus ring and enough contrast for icons and labels. The faint edges are easy to lose, so ask the AI to check them.

---
term: "flat design"
slug: flat-design
aliases: ["flat", "flat UI"]
fields: ["frontend-ui"]
topics: ["visual-style", "color-and-depth"]
level: beginner
short_definition: "An interface style built from simple shapes, type and solid colors, with no shadows or textures that fake depth."
example_prompt: "Make the settings page flat: solid colors, no gradients or drop shadows, 1px borders only. Keep buttons clearly clickable with a filled background and a hover color."
vague_phrases:
  - "make it flat, no shadows"
  - "clean and simple, no 3D"
ai_mistake: "An AI may remove every shadow and border, so buttons look like plain text and users cannot tell what is clickable."
related: ["skeuomorphism", "neumorphism", "glassmorphism", "minimal-design"]
confused_with:
  - slug: skeuomorphism
    difference: "Flat design drops depth and imitation of real objects, while skeuomorphism copies real objects with texture and shadow."
sources:
  - title: "Wikipedia: Flat design"
    url: "https://en.wikipedia.org/wiki/Flat_design"
    supports: "Defines flat design as a minimalist style that uses simple elements, typography and flat colors."
  - title: "NN/g: Flat Design: Its Origins, Its Problems, and Why Flat 2.0 Is Better for Users"
    url: "https://www.nngroup.com/articles/flat-design/"
    supports: "Says flat design became popular around 2012 and that missing signifiers on clickable elements is a major usability problem."
status: reviewed
updated: 2026-12-15
---

## Explanation
Think of a paper cutout collage: every piece is one color and lies on the same plane. Flat design builds screens like that. Buttons, cards and icons are plain shapes with solid fills. Nothing pretends to be a real object.

## Why it exists
Earlier interfaces copied real objects, with textures, shadows and shine. That took more work to draw and more effort to load, and it did not scale well to many screen sizes. Flat design drops the imitation to keep the screen simple. The cost, as NN/g describes, is that without shadows or other signs, people may not see what can be clicked.

## Where the name comes from
"Flat" refers to the lack of depth cues: no shadow, bevel or texture. NN/g dates its popularity to around 2012. The sources listed here do not name who first used the term.

## When prompting AI
Say what "flat" must keep: a clear clickable look for buttons and links, such as a filled color or an underline. Without that line, an AI may strip all signifiers. Name the color palette and the border width you want.

## Example
Flat primary button: `background: #1a5fd0; color: #fff; border: 0; border-radius: 6px;` with a darker background on hover.

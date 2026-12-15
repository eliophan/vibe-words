---
term: "frame"
slug: frame-figma
sense: "UI design"
aliases: ["Figma frame"]
fields: ["frontend-ui"]
topics: ["design-tools", "layout", "figma"]
level: beginner
short_definition: "A container layer in Figma that holds child elements, defines bounds, and can represent a component or an entire screen."
example_prompt: "Convert the checkout Figma frame (390x844) into src/pages/CheckoutPage.tsx, keeping the nested header, form, and sticky summary containers intact."
vague_phrases:
  - "the box holding the whole screen in Figma"
  - "the container around these layers in the design file"
  - "the mobile screen artboard in Figma"
ai_mistake: "An AI flattens nested design containers into one list of absolute-positioned elements, losing clipping, scrolling, and responsive layout structure."
related: ["auto-layout", "grid-layout", "adaptive-layout"]
sources:
  - title: "Figma Help: Frames in Figma Design"
    url: "https://help.figma.com/hc/en-us/articles/360041539473-Frames-in-Figma"
    supports: "defines frames as container layers that organize shapes, images, and text, can be nested, and represent anything from icons to full screens"
status: draft
updated: 2026-12-15
---

## Explanation
In Figma, a frame is a container layer that holds other layers such as text, shapes, images, and even smaller nested frames. Top-level frames on the canvas usually represent whole screens, while inner frames group components like a header, card, or button. Think of a bento box: the outer tray sets the overall boundary, and smaller compartments inside keep each item neatly separated.

## Why it exists
A screen with dozens of loose shapes and text layers becomes impossible to resize, scroll, or translate into code cleanly. Grouping elements into nested containers establishes parent-child relationships so layouts, clipping, and responsive constraints behave predictably.

## Where the name comes from
The word borrows the everyday idea of a picture frame that sets a visible boundary around what sits inside it. Figma Help documents how frames work in Figma Design, though it does not document when the term was first adopted in UI tools.

## When prompting AI
Name the frame dimensions and nesting structure when translating a Figma design into HTML and CSS. Tell the AI which inner frames map to semantic elements (like `<header>`, `<section>`, or reusable components) and whether overflow should clip or scroll.

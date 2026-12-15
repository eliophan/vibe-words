---
term: "monochrome"
slug: monochrome
aliases: ["monochromatic", "single-color palette"]
fields: ["frontend-ui", "ai-image-video"]
topics: ["color", "visual-style"]
level: beginner
short_definition: "A palette made of one color and its lighter and darker values."
example_prompt: "Give the dashboard a monochrome blue palette: one hue (220), five shades from 95% to 20% lightness for background, cards, borders, text and the primary button. No other hues except red for errors."
vague_phrases:
  - "use one color everywhere"
  - "all shades of blue, nothing else"
ai_mistake: "An AI may add a second accent color for buttons or charts, so the palette is no longer one color."
related: ["pastel-colors", "gradient-color", "high-contrast"]
sources:
  - title: "Wikipedia: Monochrome"
    url: "https://en.wikipedia.org/wiki/Monochrome"
    supports: "Says a monochrome or monochromatic image, object or palette is composed of one color or values of one color, and that grayscale is a separate case."
status: reviewed
updated: 2026-12-15
---

## Explanation
Imagine a room painted in one blue, with a dark navy sofa and a pale blue wall. The color is the same; only the lightness changes. A monochrome design works the same way: one hue, many values, so the page feels unified.

## Why it exists
With many hues, a page needs rules for which color means what, and colors can clash. Using one hue removes the clash and makes the palette easy to keep consistent. The price is that color alone can no longer separate things, so contrast and spacing must do that job.

## Where the name comes from
The word joins the Greek-derived parts "mono", meaning one, and "chrome", meaning color. The listed source does not trace its history further.

## When prompting AI
Give the single hue and the number of shades, and state the exceptions, such as red for errors. Say that contrast between text and background must still meet a target ratio.

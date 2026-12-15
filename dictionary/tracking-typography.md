---
term: "tracking"
slug: tracking-typography
sense: "typography"
aliases: ["letter spacing", "letter-spacing", "character spacing"]
fields: ["frontend-ui"]
topics: ["typography", "spacing"]
level: beginner
short_definition: "Adding or removing the same amount of space between all letters in a word, line or block of text."
example_prompt: "Add letter-spacing: 0.08em to the all-caps labels in Button.tsx and tighten tracking to -0.02em on the 48px h1, keeping body text at 0."
vague_phrases:
  - "make the letters more spread out"
  - "the text feels cramped"
  - "space out the heading letters"
ai_mistake: "An AI applies 2px of letter spacing to both 12px labels and 48px headings. The same gap takes up much more space relative to the smaller letters."
related: ["kerning", "type-scale"]
confused_with:
  - slug: kerning
    difference: "Tracking changes all gaps by the same amount; kerning fixes the gap of one chosen pair."
sources:
  - title: "Wikipedia: Letter-spacing"
    url: "https://en.wikipedia.org/wiki/Letter-spacing"
    supports: "definition; tracking as a synonym; tracking versus kerning; units relative to type size"
  - title: "MDN Web Docs: letter-spacing"
    url: "https://developer.mozilla.org/en-US/docs/Web/CSS/letter-spacing"
    supports: "the CSS property that sets it"
  - title: "Apple Human Interface Guidelines: Typography"
    url: "https://developer.apple.com/design/human-interface-guidelines/typography"
    supports: "designers adjust tracking; the system font adjusts it by point size"
status: reviewed
updated: 2026-12-15
---

## Explanation
Tracking adds or removes the same amount of space between letters across a span of text. Wide tracking makes text airy. Tight tracking makes it dense.
In CSS it is the letter-spacing property. Small all-caps labels usually look better with a little extra space. Large headings often look better slightly tighter.
It is like the volume knob for the whole line: every letter moves by the same amount.

## Why it exists
Text has a "density" that the reader feels: how dark and packed a line looks. The default spacing is a compromise for one size and one style.
All-caps text and very small or very large text need a different density to stay easy to read, and you need one control that shifts the whole line together.
Tracking is that control. Kerning is the other tool, for single pairs.

## Where the name comes from
Wikipedia lists "tracking" as another name for letter spacing: an even adjustment to the space between letters to change the visual density of a line or block of text.
The sources do not document who first used this sense of tracking or why.
Do not confuse this with "tracking" as in analytics or eye tracking. Here it only means letter spacing.

## Example
```css
.label { text-transform: uppercase; letter-spacing: 0.08em; }
h1 { letter-spacing: -0.02em; }
```

## When prompting AI
Give the size, the case and the unit: "0.05em on 12px uppercase labels". Use em so the spacing scales with font size. Ask for different tracking by text size if you have several.

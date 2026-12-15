---
term: "leading"
slug: leading-typography
sense: "typography"
aliases: ["line spacing", "line height", "line-height"]
fields: ["frontend-ui"]
topics: ["typography", "spacing"]
level: beginner
short_definition: "The vertical space from one line of text to the next, set so lines are easy to follow."
example_prompt: "Set line-height to 1.5 for the article body in Post.tsx and 1.2 for the headings, so wrapped lines are easy to follow and do not touch."
vague_phrases:
  - "the lines are too close together"
  - "the paragraph feels squished"
  - "add more space between lines"
ai_mistake: "An AI sets line-height: 24px on a parent. A child with a bigger font inherits that fixed value, and its lines overlap. A unitless number would scale with the font."
related: ["line-length", "type-scale"]
sources:
  - title: "Wikipedia: Leading"
    url: "https://en.wikipedia.org/wiki/Leading"
    supports: "definition; origin from lead strips between lines of type"
  - title: "MDN Web Docs: line-height"
    url: "https://developer.mozilla.org/en-US/docs/Web/CSS/line-height"
    supports: "CSS line-height; unitless numbers are preferred"
  - title: "Apple Human Interface Guidelines: Typography"
    url: "https://developer.apple.com/design/human-interface-guidelines/typography"
    supports: "text styles include leading; loose leading helps wide columns"
status: reviewed
updated: 2026-12-15
---

## Explanation
In digital typography, leading usually means the distance from one baseline to the next. More leading gives more air between lines.
Too little and the lines crowd and the eye jumps to the wrong line. Too much and the lines fall apart into separate strips.
It is like the gap between lanes on a road: wide enough to stay in your lane, not so wide that you lose the road.

## Why it exists
When a line ends, the eye has to travel back to the start of the next line. If lines are close and long, the eye lands on the wrong one.
Extra space between lines gives the eye a clear path. The right amount depends on the font, the size and the line length, so there is no single value.
The word exists so designers can say "this much space between lines" apart from the size of the letters.

## Where the name comes from
Wikipedia says the word comes from lead strips that were put between set lines of lead type, hence the pronunciation "ledding" and not "leeding".
The practice became popular in the eighteenth century. CSS `line-height` controls line box height and commonly sets the spacing between lines.

## Example
```css
body { line-height: 1.5; }
h1 { line-height: 1.2; }
```

## When prompting AI
Ask for unitless `line-height`. Start at 1.5 for main paragraphs, as MDN recommends. Give headings their own value and check wrapped text at different widths.

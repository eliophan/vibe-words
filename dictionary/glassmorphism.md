---
term: "glassmorphism"
slug: glassmorphism
aliases: ["frosted glass", "glass effect"]
fields: ["frontend-ui"]
topics: ["visual-style", "color-and-depth"]
level: beginner
short_definition: "A visual style where panels are semi-transparent and blur what is behind them, like frosted glass."
example_prompt: "Give the pricing cards in Pricing.tsx a glassmorphism look: 60% white background, backdrop-filter blur(12px), a 1px light border, on top of the purple gradient hero. Keep body text at a contrast ratio of at least 4.5:1."
vague_phrases:
  - "make the cards see-through and blurry"
  - "frosted glass look"
ai_mistake: "An AI may only lower the opacity of a card, so the text behind it shows through and is hard to read, with no blur at all."
related: ["neumorphism", "flat-design", "high-contrast", "gradient-color"]
sources:
  - title: "NN/g: Glassmorphism: Definition and Best Practices"
    url: "https://www.nngroup.com/articles/glassmorphism/"
    supports: "Defines glassmorphism as translucency that mimics frosted glass, works best in front of gradients or complex backgrounds, and can hurt accessibility if overused."
  - title: "MDN: backdrop-filter"
    url: "https://developer.mozilla.org/en-US/docs/Web/CSS/backdrop-filter"
    supports: "backdrop-filter blurs the area behind an element, and the element needs to be at least partly transparent for the effect to show."
status: reviewed
updated: 2026-12-15
---

## Explanation
Think of a bathroom window with frosted glass. You can see light and shapes behind it, but not the details. Glassmorphism gives interface panels the same look: a see-through surface that blurs the content behind it. The blur makes a panel feel like it floats above the page.

## Why it exists
Flat screens have no real depth, yet people use depth to tell which thing is in front. Designers need a cheap way to say "this panel is above that background". A blurred, translucent layer does that while still letting the background colors show through. The cost is that text sits on a changing background, so readability depends on what is behind it.

## Where the name comes from
The name joins "glass" and "morphism", the ending used by the earlier name neumorphism. NN/g describes the style as mimicking frosted glass and notes it has grown in popularity since 2020. The sources listed here do not document who first used the word.

## When prompting AI
Ask for the blur, not only transparency: name the blur radius, the background opacity and the border. Say what sits behind the panel, because the effect needs a colorful or detailed background to be visible. Add a minimum text contrast, such as 4.5:1, so the AI does not trade readability for looks.

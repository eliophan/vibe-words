---
term: "focus state"
slug: focus-state
fields: ["frontend-ui"]
topics: ["accessibility", "interaction-design", "keyboard"]
level: beginner
short_definition: "The state of an interface element selected to receive input, often shown by a visible outline."
example_prompt: "Add a clear focus state to all buttons and links in the app: use :focus-visible with a 2px outline and at least 3:1 contrast against adjacent colours, and never set outline: none without a replacement."
vague_phrases:
  - "I cannot see where I am when I press Tab"
  - "remove the ugly outline"
  - "keyboard navigation does not work well"
ai_mistake: "To remove an \"ugly\" blue outline, an AI adds outline: none. Keyboard users can then no longer see where they are on the page."
related: ["affordance", "touch-target"]
sources:
  - title: "MDN Web Docs: :focus-visible"
    url: "https://developer.mozilla.org/en-US/docs/Web/CSS/:focus-visible"
    supports: "shows focus indicator by input type; do not remove focus styles"
  - title: "web.dev: Focus"
    url: "https://web.dev/articles/focus"
    supports: "why keyboard users need to see focus"
  - title: "Wikipedia: Focus (computing)"
    url: "https://en.wikipedia.org/wiki/Focus_(computing)"
    supports: "meaning of focus in computing"
status: reviewed
updated: 2026-12-15
---

## Explanation
A control has focus when it is selected to receive keyboard input. A focus indicator, often a ring, makes that state visible.
It is like a cursor in a text document, but for buttons and links.

## Why it exists
Many people use a keyboard or devices that act like one, because of a preference, a broken mouse or a motor limit, as web.dev explains.
Without a visible mark they are lost: they press keys and cannot tell what will happen. The browser draws a default ring so they can see, and removing it takes away their map.

## Where the name comes from
"Focus" here is the computer term for the element that receives input. Wikipedia describes this meaning of focus in computing.
The CSS :focus-visible selector, per MDN, applies when the browser decides a focus indicator is helpful, for example during keyboard use. The sources do not document who first called it a "state".

## When prompting AI
Ask for a visible `:focus-visible` style and test it using Tab and Shift+Tab. Choose an outline colour that stays visible against each background.

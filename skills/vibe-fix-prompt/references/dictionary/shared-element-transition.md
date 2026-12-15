---
term: "shared element transition"
slug: shared-element-transition
aliases: ["shared element", "hero transition"]
fields: ["frontend-ui"]
topics: ["animation", "navigation"]
level: intermediate
short_definition: "A transition that makes matching elements in two views look like one object moving or changing size."
example_prompt: "Animate the selected thumbnail in ProductList.tsx into the hero in ProductPage.tsx as a shared element transition. Use the View Transition API for the route change and give only the matching image in each view `view-transition-name: product-image`. Keep navigation working without the API."
vague_phrases:
  - "the image should fly into the next page"
  - "smooth transition between list and detail"
  - "make the card expand into the page"
ai_mistake: "An AI uses a fade between pages. The image disappears and a new one appears, so the user loses track of what they tapped."
related: ["origin-aware-animation", "interruptible-animation"]
sources:
  - title: "MDN Web Docs: view-transition-name"
    url: "https://developer.mozilla.org/en-US/docs/Web/CSS/view-transition-name"
    supports: "elements animate separately from the default cross-fade"
  - title: "MDN Web Docs: View Transition API"
    url: "https://developer.mozilla.org/en-US/docs/Web/API/View_Transition_API"
    supports: "animated transitions between views"
status: reviewed
updated: 2026-12-15
---

## Explanation
In a shared element transition, an item on screen A and the matching item on screen B are treated as the same thing. It moves and resizes between them while the rest of the screen changes.
It is like a photo you pick up from a table and hold up close: you still know it is the same photo.

## Why it exists
When a screen changes completely, the user has to work out where things went. A cut or fade breaks the link between the card they tapped and the page they now see.
Moving one element across shows continuity, so the user knows what happened and where they are.

## Where the name comes from
The history of the phrase is not documented in the sources used here. The parts are plain: an element shared by two screens, and a transition.
On the web, MDN describes view-transition-name, which lets chosen elements take part in a view transition and animate separately from the rest of the page, which uses a default cross-fade.

## When prompting AI
Name the element on both screens and a shared identifier. Ask for the web View Transition API, or your platform feature, and a fallback for browsers without it.

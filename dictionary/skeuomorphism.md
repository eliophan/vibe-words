---
term: "skeuomorphism"
slug: skeuomorphism
aliases: ["skeuomorphic", "skeuomorphic design", "skeuomorph"]
fields: ["frontend-ui"]
topics: ["visual-style", "color-and-depth"]
level: beginner
short_definition: "Interface design that imitates real physical objects, such as raised buttons, leather texture or paper."
example_prompt: "Style the volume knob in Mixer.tsx as skeuomorphic: brushed metal gradient, inner shadow around the edge, and a notch that rotates as the value changes. Keep it a native <input type=range> underneath for accessibility."
vague_phrases:
  - "make the button look like a real button"
  - "realistic 3D buttons with texture"
ai_mistake: "An AI may draw the fake object as one static image, so it does not react to hover, press or resize, and screen readers cannot use it."
related: ["flat-design", "neumorphism"]
confused_with:
  - slug: flat-design
    difference: "Skeuomorphism copies real objects with texture and shadow, while flat design removes depth and uses simple solid shapes."
sources:
  - title: "NN/g: Skeuomorphism"
    url: "https://www.nngroup.com/articles/skeuomorphism/"
    supports: "Describes skeuomorphism as digital interfaces that imitate physical elements, which reduces the learning curve for unfamiliar interactions, and notes it was criticized for its excesses."
  - title: "Wikipedia: Skeuomorph"
    url: "https://en.wikipedia.org/wiki/Skeuomorph"
    supports: "Explains the word comes from the Greek skeuos (container or tool) and morphe (shape), and that designers may use skeuomorphs to make a new design feel familiar."
status: reviewed
updated: 2026-12-15
---

## Explanation
Think of a note-taking app that looks like a yellow legal pad, with torn paper at the top. The screen borrows the look of a real thing so you know what to do. A skeuomorphic button looks pressable because it looks like a real button.

## Why it exists
New interfaces ask people to learn new actions. Copying objects they already know gives them a clue: a switch looks like a switch. The problem is that the copy costs effort to draw, fills the screen with decoration and can mislead when the digital thing does not behave like the object.

## Where the name comes from
Wikipedia says "skeuomorph" combines the Greek skeuos, meaning container or tool, and morphe, meaning shape. It says the word has been used for material objects since 1890, and for graphic elements in computer interfaces since the 1980s.

## When prompting AI
Name the real object to copy and the parts that must still work: hover, pressed and focus states, and screen-reader labels. Ask for CSS or vector shapes, not one flattened image, so the control can resize and change state.

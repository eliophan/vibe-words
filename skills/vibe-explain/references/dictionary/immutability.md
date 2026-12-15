---
term: immutability
slug: immutability
aliases: [immutable, immutable data]
fields: [vibe-coding, frontend-ui, backend-database]
topics: [functional-programming, data-modeling]
level: intermediate
short_definition: The property that a value's visible state stays the same after it is created.
example_prompt: "State updates in cartReducer mutate the array with push. Make them immutable: return a new array with spread, so React sees a new reference and re-renders."
vague_phrases:
  - the data changed and I don't know who did it
  - don't modify the original
  - React doesn't update the screen
ai_mistake: An AI often uses push, splice or direct assignment on shared state, which causes bugs where other code sees the data change or the UI fails to refresh.
related: [pure-function, side-effect, encapsulation, make-illegal-states-unrepresentable]
english_example: "Our config object is immutable, so no module can change it at run time."
sources:
  - title: "Wikipedia: Immutable object"
    url: "https://en.wikipedia.org/wiki/Immutable_object"
    supports: "definition: an object whose state cannot be modified after it is created; contrast with mutable objects"
status: reviewed
updated: 2026-12-15
---

## Explanation
An immutable value is like a printed page: if you want a different text, you print a new page rather than erase the old one.
In code, "changing" the data means producing a new value and leaving the old one untouched.

## Why it exists
When data can change, anyone who holds a reference can alter it, and everyone else sees the change without warning.
The root problem is shared mutable state: you cannot know whether a value is the same as a moment ago. This causes bugs in concurrent code and stale screens in UI frameworks.
Immutable data can be shared freely, because nobody can change it.

## Where the name comes from
The word means "not mutable": *mutable* is "able to be changed", and the negative prefix reverses it.
Wikipedia uses the term in this sense and contrasts it with mutable objects. The sources I opened do not document who first used it for programming.

## When prompting AI
Say "return a new object, never mutate the input", and name the data (the cart, the config).
Ask for readonly types where your language supports them.

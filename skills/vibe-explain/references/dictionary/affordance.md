---
term: "affordance"
slug: affordance
fields: ["frontend-ui"]
topics: ["interaction-design", "usability"]
level: beginner
short_definition: "An action an object or interface makes possible for a user, such as pressing a button to run a command."
example_prompt: "Give the Delete control in Row.tsx a real affordance: turn the text into a native button wired to the delete handler, with a visible label and focus style so people can find and operate it."
vague_phrases:
  - "users do not know they can click it"
  - "it does not look clickable"
  - "make the button look like a button"
ai_mistake: "An AI gives plain text button styling but leaves it unable to run the action when clicked or activated by keyboard."
related: ["focus-state", "touch-target"]
sources:
  - title: "Wikipedia: Affordance"
    url: "https://en.wikipedia.org/wiki/Affordance"
    supports: "coined by Gibson; Norman 1988 meaning for design; Norman later added the term signifier"
status: reviewed
updated: 2026-12-15
---

## Explanation
A working door handle lets you pull the door. Its shape can also show where to grip. The ability to pull is an affordance, and the visible clue is a signifier.
A working button lets you run a command by pressing it. The ability to run the command is the affordance. The button's label can signal what pressing it will do.

## Why it exists
Users need controls that can perform the actions they expect. If a control looks clickable but does nothing, the clue suggests an action that the interface does not provide.
The reverse also hurts: a control that works but gives no clue is easy to miss. Both the action and the clue have to exist.

## Where the name comes from
Wikipedia says psychologist James J. Gibson coined the term in his 1966 book The Senses Considered as Perceptual Systems, and gave his best-known definition in his 1979 book The Ecological Approach to Visual Perception.
In 1988 Donald Norman took the word into human-computer interaction to mean the action possibilities that are readily perceivable. His book The Design of Everyday Things made this meaning popular in design.
Norman later used the word signifier for the clue that tells users where or how to act.
When the environment affords an action, it makes that action possible.

## When prompting AI
Name the action the control should support and ask for a visible clue that shows how to use it. Test that the control performs the action with both pointer and keyboard.

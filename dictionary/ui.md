---
term: "UI"
slug: ui
aliases: ["user interface"]
fields: ["frontend-ui", "vibe-coding"]
topics: ["interface-design", "visual-design", "components"]
level: beginner
short_definition: "The visual and interactive controls—such as buttons, screens, menus, and inputs—through which a person operates a piece of software or hardware."
example_prompt: "Keep the backend API unchanged and redesign only the UI in src/components/TaskBoard.tsx: tighter card spacing, clearer button hierarchy, and visible keyboard focus rings."
vague_phrases:
  - "the screens, buttons, and visual side of the app"
  - "what the user sees and clicks on"
  - "the front-end look and controls"
ai_mistake: "When asked to improve the UI, an AI silently alters backend data models or business logic instead of changing only the visual layout and interactive controls."
related: ["usability", "affordance", "theme", "icon"]
confused_with:
  - slug: ux
    difference: "UI is the concrete controls, screens, and visual presentation you interact with, while UX is the overall experience and feeling of using the whole product."
sources:
  - title: "MDN Glossary: UI"
    url: "https://developer.mozilla.org/en-US/docs/Glossary/UI"
    supports: "defines UI (User Interface) as anything that facilitates interaction between a user and a machine, such as a webpage, input form, command-line prompt, or app front end"
status: reviewed
updated: 2026-12-15
---

## Explanation
UI stands for "user interface"—every control, screen, button, form, menu, or command prompt that lets a human interact with a machine or software program. In web and app work, UI usually refers to the visual layout, typography, colors, and interactive components on the screen. Think of the steering wheel, pedals, and dials inside a car: they are the concrete controls you touch and look at to drive.

## Why it exists
Software runs on data structures and code that people cannot manipulate directly. A clear interface translates human goals into actions the system understands and shows the system's current state back in a form people can read.

## Where the name comes from
"UI" is an initialism of "user interface"—the boundary ("interface") where the "user" meets the machine. MDN defines the abbreviation in its glossary; the cited entry does not document who first coined the phrase.

## When prompting AI
Use "UI" when you want changes to visual layout, styling, or interactive components without touching business logic or API contracts. Pair it with the exact files, design system, and interaction states (hover, focus, loading, error) you expect.

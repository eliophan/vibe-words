---
term: "icon"
slug: icon
aliases: ["UI icon"]
fields: ["frontend-ui"]
topics: ["visual-design", "usability", "navigation"]
level: beginner
short_definition: "A small graphic symbol that represents an object, action, or state inside an interface."
example_prompt: "Add a 16px Lucide icon beside each navigation label in src/components/Sidebar.tsx, using aria-hidden='true' on decorative icons and aria-label on any icon-only buttons."
vague_phrases:
  - "the little picture next to the button text"
  - "a small symbol instead of words"
  - "add tiny graphics for edit and delete"
ai_mistake: "An AI uses cryptic icon-only buttons without text labels or accessible names, leaving users guessing what each symbol does."
related: ["favicon", "tooltip", "affordance", "touch-target"]
sources:
  - title: "Nielsen Norman Group: Icon Usability"
    url: "https://www.nngroup.com/articles/icon-usability/"
    supports: "defines icons as visual representations of an object, action, or idea in a GUI and explains why text labels reduce ambiguity"
status: reviewed
updated: 2026-12-15
---

## Explanation
An icon is a compact visual symbol—like a magnifying glass for search, a trash can for delete, or a gear for settings—that stands for an action, object, or status. It works like a road sign: a quick glance conveys the idea faster than reading a full sentence, as long as the symbol is familiar. Because few symbols are universally understood, pairing icons with short text labels usually makes interfaces easier to use.

## Why it exists
Screens have limited space, especially in toolbars, navigation bars, and mobile apps, where long text labels crowd the layout. Compact symbols let users scan recurring controls quickly once they recognize the visual cue.

## Where the name comes from
"Icon" is an English word for a likeness or representative symbol. Nielsen Norman Group defines UI icons as visual representations of an object, action, or idea; the cited article does not document when computing first adopted the word.

## When prompting AI
Name the icon library (such as Lucide or Heroicons), the exact size and stroke weight, and whether each icon needs a visible text label. For icon-only buttons, explicitly ask for an `aria-label` and a tooltip so both sighted and screen-reader users know what it does.

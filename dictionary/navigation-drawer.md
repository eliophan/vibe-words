---
term: "drawer"
slug: navigation-drawer
sense: slide-in menu
aliases: ["navigation drawer", "side drawer", "side menu", "hamburger menu"]
fields: ["frontend-ui"]
topics: ["navigation", "mobile-ui"]
level: beginner
short_definition: "A panel that slides in from the side of the screen to hold navigation links or other options."
example_prompt: "On screens under 768px, move the sidebar links in Sidebar.tsx into a left drawer: hidden by default, opened by the menu button, 280px wide, closes on link click, Escape or tap on the dimmed area."
vague_phrases:
  - "a menu that slides out from the side"
  - "hamburger menu panel"
ai_mistake: "An AI may hide the drawer with display: none and forget to move keyboard focus into it, so keyboard users cannot reach the links."
related: ["bottom-sheet", "header-layout", "progressive-disclosure"]
sources:
  - title: "Android Developers: Navigation drawer"
    url: "https://developer.android.com/develop/ui/compose/components/drawer"
    supports: "The navigation drawer is a slide-in menu that lets users navigate to various sections of an app, opened by swiping from the side or tapping a menu icon."
status: draft
updated: 2026-12-15
---

## Explanation
Think of a filing cabinet drawer that slides out when you need it and slides back when you are done. A drawer in an interface does the same: it is hidden at the screen edge, opens on a tap or swipe, and holds links or filters.

## Why it exists
Small screens cannot show a full sidebar next to the content. Putting navigation in a hidden panel saves space for the content. The cost is that hidden links are less visible, so important actions should not live only there.

## Where the name comes from
The name uses the furniture image: a drawer slides out from a body and back in. Android's documentation uses "navigation drawer" for this component. The listed source does not trace who first used the term.

## When prompting AI
Give the side (left or right), width, the trigger, and all the ways to close it. Ask for focus handling: focus moves into the drawer on open and returns to the trigger on close.

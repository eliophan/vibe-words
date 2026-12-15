---
term: "bottom sheet"
slug: bottom-sheet
aliases: ["modal bottom sheet", "action sheet"]
fields: ["frontend-ui"]
topics: ["mobile-ui", "overlays"]
level: beginner
short_definition: "A panel that slides up from the bottom edge of the screen to show a task or options related to the current screen."
example_prompt: "On the mobile product page, open the size picker as a bottom sheet: slides up from the bottom, covers at most 60% of the screen height, dims the page behind, and closes on swipe down or tap outside."
vague_phrases:
  - "a menu that comes up from the bottom"
  - "slide-up panel on mobile"
ai_mistake: "An AI may build it as a centered popup, which is hard to reach with a thumb and does not slide or dismiss with a swipe."
related: ["navigation-drawer", "safe-area", "touch-target"]
sources:
  - title: "Android Developers: Bottom sheets"
    url: "https://developer.android.com/develop/ui/compose/components/bottom-sheets"
    supports: "Android's Compose library provides a ModalBottomSheet composable with an onDismissRequest callback for implementing a bottom sheet."
  - title: "Apple Human Interface Guidelines: Sheets"
    url: "https://developer.apple.com/design/human-interface-guidelines/sheets"
    supports: "A sheet helps people perform a scoped task closely related to their current context, and can be modal or non-modal on iOS and iPadOS."
status: reviewed
updated: 2026-12-15
---

## Explanation
Think of a drawer under a counter that pulls up toward you instead of out. On a phone, a bottom sheet rises from the bottom edge and holds a small task: pick a size, share a link, set a filter. The page stays visible behind it, so you know where you are.

## Why it exists
Phones are held with one hand, and the thumb reaches the bottom of the screen easily. A full new screen for a small choice is heavy and loses context. A bottom sheet keeps the task close to the thumb and to the page it belongs to.

## Where the name comes from
The name describes what it looks like: a sheet, like a sheet of paper, that sits at the bottom. Apple's guidelines use "sheet" for the family of panels that appear over a parent view. The sources do not say who first used "bottom sheet".

## When prompting AI
Say whether it is modal (dims the page and blocks it) or not, how high it can go, and how users close it (swipe, tap outside, button). Mention the safe area at the bottom of the screen.

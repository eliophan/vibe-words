---
term: "tab"
slug: tab
sense: "UI navigation"
aliases: ["tabs", "tab bar"]
fields: ["frontend-ui"]
topics: ["navigation", "components", "accessibility"]
level: beginner
short_definition: "A row of selectable labels that switches between parallel content panels inside the same area without leaving the page."
example_prompt: "Add a tab bar to src/pages/SettingsPage.tsx with three tabs—Profile, Billing, and Security—using ARIA tablist/tab/tabpanel roles, arrow-key navigation, and URL query sync."
vague_phrases:
  - "buttons at the top that switch between views in place"
  - "folder-like dividers to flip between sections"
  - "switch between panels without reloading the page"
ai_mistake: "An AI styles plain <div> clicks as tabs without keyboard arrow support, ARIA roles, or a clear active indicator, or uses tabs when users need to compare two sections side by side."
related: ["accordion", "focus-state", "progressive-disclosure"]
sources:
  - title: "MDN: ARIA tab role"
    url: "https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Roles/tab_role"
    supports: "describes the tab pattern as a group of visual tabs beside or above a content area where selecting a tab displays its associated tabpanel"
  - title: "Nielsen Norman Group: Tabs, Used Right"
    url: "https://www.nngroup.com/articles/tabs-used-right/"
    supports: "explains that UI tabs organize content navigation and evolved from the classic physical file-folder metaphor"
status: reviewed
updated: 2026-12-15
---

## Explanation
A tab is one clickable label in a row or column of labels that swaps the visible panel inside a shared space on the screen. Only one tab's panel is active at a time, and the selected label stays highlighted so you always know which view you are looking at. It works just like the labeled dividers in a physical file folder: you flip to one section without pulling out the whole cabinet.

## Why it exists
Showing every related view—like Account, Billing, and Notifications—on one long page overwhelms users and forces heavy scrolling. Tabs organize parallel categories into the same screen area so users can switch between them in one click.

## Where the name comes from
Nielsen Norman Group notes that interface tabs evolved from the classic physical file-folder tab metaphor—the small projecting strip at the top of a folder divider. The cited sources do not document the exact first software interface to use the pattern.

## When prompting AI
List the exact tab names, which tab is active by default, whether the active tab should persist in the URL, and whether keyboard users should move between tabs with arrow keys. Avoid tabs when users must compare content across panels at the same time.

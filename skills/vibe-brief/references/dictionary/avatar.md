---
term: "avatar"
slug: avatar
aliases: ["profile picture", "userpic"]
fields: ["frontend-ui", "game-design"]
topics: ["components", "identity", "profile"]
level: beginner
short_definition: "A small visual image, icon, or initials circle that represents a specific user or character inside an interface."
example_prompt: "Create src/components/UserAvatar.tsx that displays a 36px circular avatar image with object-cover, falls back to two-letter initials on a deterministic background color when no photo is set, and includes meaningful alt text."
vague_phrases:
  - "the small round profile photo next to a username"
  - "the user picture or initials circle in the top right"
  - "show the person's icon beside each comment"
ai_mistake: "An AI renders a broken image icon whenever a user has no uploaded photo, or stretches non-square photos instead of cropping them cleanly with object-cover."
related: ["badge", "icon", "border-radius", "fallback"]
sources:
  - title: "Wikipedia: Avatar (computing)"
    url: "https://en.wikipedia.org/wiki/Avatar_(computing)"
    supports: "defines an avatar in computing as a graphical representation of a user, character, or persona, including 2D profile pictures in online communities and 3D models in virtual worlds"
status: reviewed
updated: 2026-12-15
---

## Explanation
An avatar is the small graphic—usually a circular photo, illustrated icon, or pair of initials—that visually represents a person or account in a header, comment thread, or chat list. In games and virtual worlds, it can also be a 3D character controlled by the player. Think of the photo badge on an employee ID card: it lets you recognize who is speaking before you even read the name.

## Why it exists
In collaborative apps, feeds, and chat threads, lists of plain text names blur together quickly. A consistent visual marker beside each person's actions makes conversations and ownership much faster to scan.

## Where the name comes from
Wikipedia notes that in computing, "avatar" names a graphical representation of a user or persona, also called a profile picture or userpic in online communities. The cited intro does not document the full etymology beyond its computing definition.

## When prompting AI
Ask for explicit size variants (such as `24px`, `36px`, `48px`), `object-cover` cropping so portraits never stretch, and a clean fallback (user initials or a default silhouette) when the image URL is missing or fails to load.

---
term: "scrim"
slug: scrim
aliases: ["modal backdrop", "gradient scrim", "overlay scrim"]
fields: [frontend-ui]
topics: [visual-design, layout, modals]
level: beginner
short_definition: "A subtle translucent layer or soft dark gradient placed behind modal dialogs or text over photos to guarantee legible contrast and visual separation."
example_prompt: "Place a smooth bottom-up dark gradient scrim (`rgba(0,0,0,0)` to `rgba(0,0,0,0.68)`) behind the white card title over hero photos so text passes WCAG contrast even on bright sky backgrounds."
vague_phrases:
  - "white text over bright hero photos is unreadable unless I darken the photo behind the text"
  - "the subtle dimmed translucent layer behind an open modal or bottom sheet"
  - "soft dark fade at the bottom of an image card so captions stay readable"
ai_mistake: "An AI dims the entire photo with a heavy muddy black overlay instead of a localized gradient scrim behind the text, or skips the scrim altogether leaving white text unreadable on bright images."
related: [accessibility, focus-trap, popover-api]
sources:
  - title: "Material Design 3 — Color roles (Scrim)"
    url: "https://m3.material.io/styles/color/roles"
    supports: "Material Design defines scrim as a dedicated semi-transparent overlay role used to dim underlying content and separate modals or foreground text."
updated: 2026-12-16
---

## Explanation
A scrim is a semi-transparent tint or soft directional gradient placed between a busy background and foreground content—either dimming the page behind a modal dialog/drawer, or fading smoothly behind white text laid over a photograph so the letters remain crisp without darkening the whole image. Think of theatrical gauze curtains lowered between the audience and backstage: they soften what lies behind so the foreground subject pops into clear focus.

## Why it exists
User-uploaded photos and bright hero images have unpredictable light and dark patches, making direct overlaid text fail readability contrast checks. A subtle gradient scrim solves contrast reliably without boxing text inside ugly opaque bars.

## Where the name comes from
Borrowed from theater and photography, where a scrim is a sheer woven cloth placed in front of lights or sets to diffuse brightness and soften the background.

## When prompting AI
Specify whether you need a modal backdrop scrim (dimming the whole viewport behind a sheet/dialog) or an eased directional gradient scrim behind photo text (covering only the bottom 35–45% of the image so the subject stays vivid).

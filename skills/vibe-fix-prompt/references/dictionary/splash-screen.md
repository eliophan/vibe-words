---
term: "splash screen"
slug: splash-screen
fields: ["frontend-ui"]
topics: ["mobile", "app-startup"]
level: beginner
short_definition: "A brief screen shown while an app starts, before its first usable screen appears."
example_prompt: "Configure the Android system splash screen with our app icon and a solid background. Verify that a cold launch shows it once and opens Home when ready."
vague_phrases: ["show our logo when the app opens", "fix the blank screen at startup"]
ai_mistake: "An AI adds a timed logo page after Android's system splash, so a cold launch shows two consecutive logo screens."
related: ["app-lifecycle"]
sources:
  - title: "Android documentation on splash screens"
    url: "https://developer.android.com/develop/ui/views/launch/splash-screen"
    supports: "The startup window, its icon and background, and when it appears."
status: reviewed
updated: 2026-12-15
---

## Explanation
On Android, the system can show the app icon and a background as the app opens. The first app screen takes over when it is ready. It is like a shop sign you see while the doors are opening.

## Why it exists
The operating system has to start the app and prepare its first window before the app can draw its UI. The launch screen gives visible feedback during that gap.

## Where the name comes from
Splash describes the brief visual appearance. Screen is what the user sees during launch. The source does not document the history of the phrase.

## When prompting AI
Name the launch screen and the first usable screen. Ask for a cold-launch check that looks for duplicate logo screens.

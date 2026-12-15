---
term: "app lifecycle"
slug: app-lifecycle
fields: ["frontend-ui", "testing-debugging"]
topics: ["mobile", "app-state"]
level: beginner
short_definition: "The states an app moves through as it starts, becomes active, goes into the background, and eventually stops."
example_prompt: "Handle the app lifecycle in WorkoutScreen. Save the timer state when the app backgrounds, restore it on return, and test switching away, returning, and relaunching after termination."
vague_phrases: ["remember my place when I leave the app", "pause the timer when I switch apps"]
ai_mistake: "An AI uses only screen mount and unmount handlers, so the timer keeps running when the user switches apps without navigating away."
related: ["splash-screen", "background-task", "deep-link"]
sources:
  - title: "React Native AppState API reference"
    url: "https://reactnative.dev/docs/appstate"
    supports: "Foreground and background app states and notifications when they change."
status: reviewed
updated: 2026-12-15
---

## Explanation
An app can move to the background while the same screen remains open. It may return to the foreground or start fresh after the operating system stops it. It is like setting a book aside and later reopening it at a bookmark.

## Why it exists
The operating system manages which apps get screen time and can reclaim their resources. A screen can disappear without the user navigating away, and a later launch may have to rebuild its state.

## Where the name comes from
Life refers to the app's time running, and cycle refers to transitions that recur as people open, leave, and return to it. The source does not document the history of the phrase.

## When prompting AI
Name the transitions to test and the state to restore after a fresh launch. Specify what the app should do each time it becomes active again.

---
term: "deep link"
slug: deep-link
fields: ["frontend-ui", "deploy-ops"]
topics: ["mobile", "navigation"]
level: beginner
short_definition: "A URL that targets a specific screen or item inside an app."
example_prompt: "Add a deep link for https://example.com/orders/123 in the iOS and Android app. Open order 123 after sign-in, test with the app closed and already open, and keep the web order page usable without the app."
vague_phrases: ["open that order from the link", "links keep landing on the home screen"]
ai_mistake: "An AI handles the URL only when the app is already open, so tapping the same link on a cold launch lands on Home."
related: ["app-lifecycle", "push-notification"]
sources:
  - title: "React Native Linking API reference"
    url: "https://reactnative.dev/docs/linking"
    supports: "How links enter the app on cold launch and while the app is running."
status: reviewed
updated: 2026-12-15
---

## Explanation
A deep link can take someone from an email or notification to the relevant screen. An app can register to handle links and route them to specific destinations. It is like being given a room number along with the building address.

## Why it exists
The operating system can deliver a URL to an app, but the app still has to match it to a destination. Startup and sign-in can interrupt that routing unless the app carries the destination through them.

## Where the name comes from
Deep describes reaching a destination inside the app, and link is the URL that points there. The source does not document the history of the phrase.

## When prompting AI
Give the AI the URL pattern, target screen, and expected result when the app is closed, running, or waiting for sign-in. Specify the fallback for an unavailable item.

---
term: "pull to refresh"
slug: pull-to-refresh
aliases: ["pull-to-refresh", "swipe to refresh", "pull down to reload"]
fields: ["frontend-ui"]
topics: ["mobile-ui", "gestures"]
level: beginner
short_definition: "A touch gesture where dragging a list down past its top and releasing makes the app reload its content."
example_prompt: "Add pull to refresh to the Inbox screen in InboxScreen.tsx: dragging down 80px from the top shows a spinner and refetches messages, the spinner stops when the request ends, and failures show a snackbar."
vague_phrases:
  - "swipe down to update the list"
  - "refresh by pulling the screen"
ai_mistake: "An AI may trigger the refresh when the user drags down in the middle of the list, or never stop the spinner when the request fails."
related: ["push-notification", "optimistic-update", "empty-state"]
sources:
  - title: "Wikipedia: Pull-to-refresh"
    url: "https://en.wikipedia.org/wiki/Pull-to-refresh"
    supports: "A touchscreen gesture developed by Loren Brichter: drag the screen downward and release to signal the app to refresh; first appeared in the Tweetie app."
  - title: "Android Developers: Respond to a refresh request"
    url: "https://developer.android.com/develop/ui/views/touch-and-input/swipe/respond-refresh-request"
    supports: "Android documents how an app responds to a swipe-to-refresh gesture."
status: reviewed
updated: 2026-12-15
---

## Explanation
Think of pulling a slot machine lever: you pull down and wait for the result. On a phone, you drag a list down from the top and let go, and the app fetches the newest content.

## Why it exists
Before the gesture, apps needed a refresh button, which took toolbar space. Wikipedia quotes Brichter saying other apps had to cram a refresh button somewhere. A gesture that needs no button uses the natural action of scrolling past the top.

## Where the name comes from
The name says what you do: pull, then the content refreshes. Wikipedia credits Loren Brichter with developing it and notes other names such as swipe to refresh and pull-to-reload.

## When prompting AI
Say the distance, the loading indicator, what happens on error, and whether the list keeps its scroll position. Offer a different way (a button) for people who cannot use the gesture.

---
term: "localStorage"
slug: local-storage
aliases: ["local storage", "web storage"]
fields: [frontend-ui, security]
topics: [browser-storage, web-fundamentals]
level: beginner
short_definition: "A browser API that saves key-value string data per origin persistently across browser sessions with no expiration."
example_prompt: "Save the user's light or dark theme preference in localStorage wrapped in try/catch, and keep authentication tokens out of localStorage."
vague_phrases:
  - "save UI settings in the browser so they stay after closing the tab"
  - "store client-side key-value strings in JavaScript"
  - "remember the theme or sidebar collapse on refresh"
ai_mistake: "An AI stores JWTs or session tokens in localStorage, making them stealable by any third-party script or XSS payload, or crashes in SSR where window is undefined."
related: [session-hijacking, xss, state]
confused_with:
  - slug: cookie
    difference: "localStorage stays in the browser for JavaScript to read and persists with no expiration; cookies are automatically sent with HTTP requests and support server-enforced flags such as HttpOnly."
sources:
  - title: "MDN Web Docs: Window.localStorage"
    url: "https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage"
    supports: "Read-only window property returning a Storage object scoped to the document's origin whose stored data persists across browser sessions with no expiration time (unlike sessionStorage)."
updated: 2026-12-16
---

## Explanation
`localStorage` is a simple string key-value store built into every browser, scoped to one website origin (scheme + domain + port), that survives tab closes and browser restarts until cleared. Think of a sticky note kept inside your own desk drawer at home: your scripts on that page can read or write it anytime without mailing it to the server on every network request. Unlike `sessionStorage`, it does not clear when you close the tab.

## Why it exists
Frontend apps often want to remember non-sensitive UI state—like dark mode, dismissed banners, or unsent form drafts—offline and across reloads without building a backend endpoint or bloating every HTTP request header with cookies.

## Where the name comes from
"Local" + "storage" contrasts client-side browser storage on the user's device with remote server storage and short-lived `sessionStorage`.

## When prompting AI
Use `localStorage` only for non-sensitive client preferences or drafts, guard calls against disabled storage (`try/catch`) and SSR (`typeof window`), and forbid storing auth tokens or secrets there.

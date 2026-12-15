---
term: frontend
slug: frontend
aliases: [front end, front-end, client side]
fields: [frontend-ui, vibe-coding]
topics: [architecture, web-basics]
level: beginner
short_definition: The user-facing part of an application that runs on the user's device and handles display and interaction.
example_prompt: "Build the frontend checkout form in src/pages/Checkout.tsx with client-side validation, and send the order payload to POST /api/orders."
vague_phrases:
  - the part of the app users see and click
  - the browser interface code
  - the visual side of the website
ai_mistake: An AI may put secret API keys or price-calculation authority in frontend code, where anyone can inspect or tamper with it in the browser.
related: [full-stack, component, state, never-trust-client-input]
confused_with:
  - slug: backend
    difference: Frontend is the user-facing layer running on the user's device, while backend is the server-side layer that enforces rules, stores data, and guards secrets.
english_example: "The frontend renders the product list in React and calls the API for live inventory."
sources:
  - title: "Wikipedia: Front end and back end"
    url: "https://en.wikipedia.org/wiki/Frontend_and_backend"
    supports: "defines the front end as the presentation layer interacting with users and contrasts it with the back end"
status: reviewed
updated: 2026-12-15
---

## Explanation
The frontend is everything the user sees, reads, clicks, or taps—such as screens, buttons, forms, and layouts running in a web browser or mobile app. Think of the dining room of a restaurant: it is where guests read the menu and place orders, while the kitchen stays out of sight. Because the frontend runs on the user's own device, users can inspect its code and data.

## Why it exists
Separating what users interact with from where data is stored lets teams change the look and feel without rewriting core business rules or database tables. It also creates a clear security boundary: the device in the user's hands cannot be trusted to hold private keys or enforce permissions on its own.

## Where the name comes from
"Front end" borrows a spatial metaphor from buildings and shops: the "front" is the part facing the customer, and the "back" is behind the scenes. Wikipedia notes the pairing is standard across software engineering; the cited source does not document a single coiner.

## When prompting AI
Name which files belong to the frontend and state what belongs on the backend instead. Remind the AI never to embed secret keys or rely solely on frontend validation for security or pricing.

---
term: "CORS error"
slug: cors-error
aliases: []
fields: ["frontend-ui", "backend-database"]
topics: ["browser-security", "debugging"]
level: intermediate
short_definition: "A browser error that occurs when a cross-origin request fails the browser's sharing checks."
example_prompt: "Diagnose the CORS error from http://localhost:5173 to the local API on port 3001. Check the browser console and the API's allowed origins."
vague_phrases:
  - "the browser blocks this request to our API"
  - "the page can't read the response from another origin"
ai_mistake: "An AI may add retry logic when the browser is rejecting the API's cross-origin response."
related: ["cors", "console"]
sources:
  - title: "MDN, CORS errors"
    url: "https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CORS/Errors"
    supports: "Lists causes of browser CORS errors and describes where to find diagnostics."
status: draft
updated: 2026-12-15
---

## Explanation
A CORS error tells you that the browser could not allow a page to use a request or response across origins. It is like a front desk checking whether another office authorized a document pickup. Different schemes, hosts, or ports can make two addresses different origins.

## Why it exists
Pages often need data from services at other addresses. Browsers require clear permission for that access, so a request that works in a tool outside the browser can still fail when a page makes it.

## Where the name comes from
CORS stands for Cross-Origin Resource Sharing. Error names the browser's report when those checks fail. The cited source does not document the phrase's history.

## When prompting AI
Give the page origin, the API URL, and the exact browser error. Ask the AI to check the server's intended sharing policy and any preflight request before proposing a change.

---
term: "network mocking"
slug: network-mocking
aliases: ["API mocking", "request interception", "route mocking"]
fields: ["testing-debugging", "frontend-ui"]
topics: ["test-isolation", "browser-testing"]
level: intermediate
short_definition: "Intercepting a test's network requests and returning prepared responses, so the test does not call the real API."
example_prompt: "In tests/fruits.spec.ts, use network mocking: intercept GET */api/v1/fruits before page.goto and return [{name:'Strawberry', id:21}]. Assert the page shows Strawberry and that no real request was made."
vague_phrases:
  - "don't call the real API in the test"
  - "fake the server response"
  - "test what happens when the API returns an error"
ai_mistake: "An AI lets browser tests hit the real API, so they fail when the network is down and cannot cover errors like a 500 response."
related: ["test-double", "mock-test", "stub-test", "end-to-end-test", "contract-test", "mock-data"]
sources:
  - title: "Playwright: Mock APIs"
    url: "https://playwright.dev/docs/mock"
    supports: "page.route intercepts a request and fulfills it with custom data; no requests to the real API are made"
status: reviewed
updated: 2026-12-16
---

## Explanation
The test tells the browser: when the page asks for this URL, answer with this data. The real server is never called.
It is like a film set with a painted street instead of a real one: it looks the same to the camera.

## Why it exists
Real servers are slow, change over time, and cannot be asked to fail on demand. Tests that depend on them are flaky and cannot check error paths such as timeouts or 500 errors.
Intercepting at the network edge keeps the page code real and fakes only the outside world.

## Where the name comes from
The word mocking comes from "mock", meaning imitation. Network mocking imitates the network's answers.
The cited Playwright page documents routing and fulfilling requests but does not trace the name.

## When prompting AI
Give the URL pattern, the status and the body to return. Ask for at least one error case, such as a 500 or a slow response.
Say to register the route before navigating, or the first request will go through to the real server.

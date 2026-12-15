---
term: end-to-end test
slug: end-to-end-test
aliases: [E2E test, E2E, end-to-end testing]
fields: [testing-debugging, frontend-ui, backend-database, vibe-coding]
topics: [test-layers, automated-testing]
level: beginner
short_definition: A test that exercises the entire application from the user's entry point through every real layer to the final result.
example_prompt: "Write a Playwright end-to-end test in e2e/checkout.spec.ts that signs in as a test user, adds item #42 to the cart, submits checkout, and verifies the order confirmation page."
vague_phrases:
  - test the whole app like a real user
  - click through the browser to make sure it works
  - test from the frontend all the way to the database
ai_mistake: Asked to "write E2E tests for everything", an AI often creates dozens of slow, brittle browser tests for tiny edge cases that belong in fast unit tests.
related: [test-pyramid, smoke-test, flaky-test, fixture]
confused_with:
  - slug: integration-test
    difference: An end-to-end test runs the full user workflow across the whole stack, while an integration test checks a smaller boundary between specific components.
english_example: "Before every release we run five end-to-end tests covering signup, login, and checkout."
sources:
  - title: "Playwright Documentation: Installation and Introduction"
    url: "https://playwright.dev/docs/intro"
    supports: "Playwright Test as an end-to-end test framework for web apps that drives real browsers"
  - title: "Martin Fowler: Test Pyramid"
    url: "https://martinfowler.com/bliki/TestPyramid.html"
    supports: "why broad-stack UI tests are slow, expensive, and prone to non-determinism"
  - title: "Martin Fowler: Practical Test Pyramid"
    url: "https://martinfowler.com/articles/practical-test-pyramid.html"
    supports: "end-to-end tests exercise the entire, completely integrated system, often through the UI, and are prone to flakiness"
status: reviewed
updated: 2026-12-15
---

## Explanation
An end-to-end test runs your real app from start to finish the way a real user does.
In a web app, it opens a browser, clicks buttons, sends real requests to the backend, hits the database, and checks what appears on screen.
It is like taking a finished car for a drive on the road to prove the engine, pedals, steering, and wheels all work together.

## Why it exists
Unit and integration tests check pieces and seams, but users experience the whole chain at once.
Routing mistakes, broken login cookies, missing environment variables, or CSS overlays blocking a button often appear only when every layer is wired together.
End-to-end tests catch those full-stack failures, though they are slower and more fragile than lower-level tests.

## Where the name comes from
"End-to-end" means from one end of a path to the other: here, from the user interface through the backend to storage and back.
The cited sources do not trace when the phrase entered software testing.

## When prompting AI
Say "end-to-end test" (or "E2E test") and list only the critical user journeys you want covered, such as login or checkout.
Name the runner (such as Playwright), ask for stable selectors like roles or test IDs instead of fragile CSS classes, and forbid fixed `sleep` calls to avoid flaky tests.

---
term: "Promise.all"
slug: "promise-all"
sense: "JavaScript"
fields: ["frontend-ui", "backend-database", "vibe-coding"]
topics: ["async-javascript", "concurrency"]
level: "intermediate"
short_definition: "A JavaScript method that collects results in input order once every input succeeds or rejects when one input rejects."
example_prompt: "Use Promise.all in dashboard.ts to load alerts and preferences together. Keep their result order and show an error if either request fails."
vague_phrases: ["wait for both requests together", "get all the results after they finish"]
ai_mistake: "It awaits the first request before starting the second, adding unnecessary latency for independent calls."
related: ["promise", "async-await"]
sources:
  - title: "MDN, Promise.all"
    url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise/all"
    supports: "Aggregation of inputs, preservation of input order, and rejection when an input rejects."
status: reviewed
updated: 2026-12-15
---

## Explanation
Give `Promise.all` the results of calls that start independent work. It gives you one promise for the whole group. Think of waiting for every person on a team to hand in a form, then filing those forms in team-list order. If one input rejects, the combined promise rejects and the other operations can still continue.

## Why it exists
A page can depend on several independent results. Waiting for each before starting the next adds their separate delays, and tracking each completion by hand makes it easy to act before the whole set is ready. One aggregate promise gives the caller a single completion point.

## Where the name comes from
*Promise* names the JavaScript object, and *all* refers to the requirement that every input fulfill for this method to fulfill. MDN documents this rule. The history of the method name is not documented there.

## When prompting AI
Say which calls can overlap, whether any failure should fail the whole operation, and how many calls should be in flight.

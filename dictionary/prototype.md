---
term: "prototype"
slug: prototype
aliases: []
fields: ["frontend-ui", "vibe-coding"]
topics: ["prototyping", "product-design"]
level: beginner
short_definition: "An early model built to test how an idea might work before investing in the finished product."
example_prompt: "Build a clickable prototype of the two-step return flow in returns-demo.html. Use three sample orders and cover the refund confirmation screen."
vague_phrases:
  - "make a quick version people can try"
  - "build a sample of this flow"
  - "just a quick demo"
ai_mistake: "An AI may build real refund processing when all the team needs is a clickable layout."
related: ["mock-data", "mvp"]
sources:
  - title: "GOV.UK Service Manual, Making prototypes"
    url: "https://www.gov.uk/service-manual/design/making-prototypes"
    supports: "Explains using prototypes to explore and test designs before building a service."
status: reviewed
updated: 2026-12-15
---

## Explanation
A prototype makes an idea concrete enough to try. It is like making a cardboard model of a desk to see whether it fits the room. The amount of detail depends on what you want to learn.

## Why it exists
People can agree with a description and still imagine different screens or steps. Trying an early model reveals where those expectations diverge before the team has built the full system.

## Where the name comes from
The word names an early model. The GOV.UK guide uses it for both simple sketches and more interactive versions and does not document the term's history.

## When prompting AI
State the question the prototype should answer. Specify the screens or interactions that need to work and where mock data is enough.

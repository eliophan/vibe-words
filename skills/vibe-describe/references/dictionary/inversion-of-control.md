---
term: inversion of control
slug: inversion-of-control
aliases: [IoC, Hollywood Principle]
fields: [vibe-coding, backend-database, frontend-ui]
topics: [software-design, frameworks]
level: intermediate
short_definition: A design where a framework or another outside component takes over a decision that application code would otherwise make.
example_prompt: "Use inversion of control. Don't write the main loop yourself. Register a handler function with the framework and let the framework call it when a request arrives."
vague_phrases:
  - the framework calls my function
  - who is in charge of the flow
  - don't call us, we'll call you
ai_mistake: Asked to use a framework, an AI sometimes writes its own loop around it and calls framework parts directly, fighting the way the framework expects to drive the program.
related: [dependency-injection, dependency-inversion, event-driven-architecture]
confused_with:
  - slug: dependency-injection
    difference: Inversion of control is the broad idea of handing a decision to outside code. Dependency injection hands over the choice of what a component uses.
  - slug: dependency-inversion
    difference: Inversion of control concerns who makes a decision such as when to call a handler. Dependency inversion concerns what the source code depends on.
english_example: "With React, rendering is inversion of control: you describe components and React decides when to call them."
sources:
  - title: "Wikipedia: Inversion of control"
    url: "https://en.wikipedia.org/wiki/Inversion_of_control"
    supports: "definition; Hollywood Principle; etymology traced back to 1988"
  - title: "Martin Fowler: Inversion of Control"
    url: "https://martinfowler.com/bliki/InversionOfControl.html"
    supports: "framework calls the user's code; Hollywood Principle appears in a 1983 paper by Richard Sweet on Mesa"
status: reviewed
updated: 2026-12-15
---

## Explanation
You register a handler, and a framework decides when to call it. It is like leaving your number at an audition and letting the studio decide when to call. The decision handed over depends on the design.

## Why it exists
Frameworks need to run many different programs on the same skeleton: a web server, a GUI, a test runner.
The skeleton knows the *order* of events; your code knows the *details*. If every program wrote its own main loop, each would repeat the same hard timing and error logic.
So the framework keeps the loop and calls your code at the right points. The root problem is reuse of the flow, not only of the functions.

## Where the name comes from
The word "inversion" is historical: in procedural programming your code calls reusable libraries, and here the direction is reversed.
Wikipedia says the phrase has been traced back to 1988. Fowler's page adds that the colourful synonym "Hollywood Principle" (Don't call us, we'll call you) seems to come from a 1983 paper by Richard Sweet on Mesa.

## When prompting AI
Say "register a handler" or "use the framework's lifecycle hook", and tell the AI not to build its own loop.
Name the framework and the exact hook (for example a route handler or a component render).

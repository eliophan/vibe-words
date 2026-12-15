---
term: "self-testing code"
slug: self-testing-code
aliases: ["self-testing software"]
fields: ["testing-debugging", "vibe-coding", "deploy-ops"]
topics: ["automated-testing", "continuous-integration"]
level: intermediate
short_definition: "Code that comes with automated tests you can run with one command, so passing tests give confidence it has no significant defects."
example_prompt: "Make this repo self-testing code: one command, `npm test`, must run all unit and integration tests and exit non-zero on any failure. Fix any test that needs manual setup, then show the output of a clean run."
vague_phrases:
  - "I want to know it still works after every change"
  - "how do I trust the AI's changes"
  - "a button that checks everything"
ai_mistake: "An AI changes code and says it works without running any check, or writes tests that need manual steps and so never run in CI."
related: ["tdd", "regression-test", "ci-cd", "unit-test", "code-coverage", "verify-empirically"]
english_example: "The service is self-testing, so every pull request runs the whole suite in two minutes."
sources:
  - title: "Martin Fowler: Self Testing Code"
    url: "https://martinfowler.com/bliki/SelfTestingCode.html"
    supports: "writing comprehensive automated tests with the functional software; run a single command; confident the tests illuminate bugs"
status: reviewed
updated: 2026-12-16
---

## Explanation
Self-testing code has a built-in bug detector. You run one command, and a large set of automated tests tells you if something is broken.
It is like a car with a dashboard: you do not need to open the engine to know if something is wrong.

## Why it exists
Software changes all the time. Without fast automated checks, each change may break something far away and nobody finds out until a user does.
Fixes then become scared and slow. A suite that runs on one command, each time, lets people and AI change code with a safety net.

## Where the name comes from
The code tests itself, in the sense that the tests ship with it and run by themselves.
In the cited page, Martin Fowler says he used the name in the book Refactoring.

## When prompting AI
Tell the AI the single command that must pass, and ask it to run that command before saying a change is done.
Ask it to add a test with every change, and to say what the test would have caught.

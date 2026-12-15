---
term: smoke test
slug: smoke-test
aliases: [smoke testing, sanity testing, build verification test]
fields: [testing-debugging, deploy-ops, vibe-coding]
topics: [test-layers, release-safety]
level: beginner
short_definition: A fast, shallow set of checks that a build starts and its core paths work, run before deeper testing or a release.
example_prompt: "Add a smoke test script in scripts/smoke.sh that starts the server, calls GET /health and GET /api/products, and exits non-zero if either request fails or the checks take longer than 10 seconds."
vague_phrases:
  - quick check that the app even starts
  - basic check after deploy
  - make sure the build is not completely broken
ai_mistake: Asked for a "smoke test", an AI often writes an exhaustive test suite covering dozens of edge cases, making the quick gate too slow to run on every deploy.
related: [end-to-end-test, unit-test, verify-empirically]
confused_with:
  - slug: regression-test
    difference: A smoke test is a quick check that the build runs at all, while a regression test verifies that specific existing features or past bug fixes still work.
english_example: "The deploy rolled back automatically because the post-deploy smoke test got a 500 from /health."
sources:
  - title: "Wikipedia: Smoke testing (software)"
    url: "https://en.wikipedia.org/wiki/Smoke_testing_(software)"
    supports: "definition; etymology from plumbing smoke leak tests and electronics hardware testing (Kaner, Bach, Pettichord: plug in a new board and check for smoke)"
status: reviewed
updated: 2026-12-15
---

## Explanation
A smoke test is a quick, basic check that a new build or deployment boots up and handles its most important actions without immediately crashing.
It does not test every corner case; it only answers "is this build healthy enough to bother testing further or serving traffic?"
It is like turning the key in a repaired car to see if the engine starts before taking it onto the highway.

## Why it exists
Full test suites and manual QA take time, and a broken config, missing dependency, or crash on startup wastes everyone's effort.
Running a tiny, fast check first fails in seconds when something fundamental is wrong, saving CI minutes and catching bad deploys immediately.

## Where the name comes from
Wikipedia traces the phrase to plumbing, where workers blow smoke through closed pipes to find leaks before they fill them with water.
Kaner, Bach and Pettichord's *Lessons Learned in Software Testing* traces it instead to electronics: you plug in a new board and see whether it smokes.

## When prompting AI
Say "smoke test" and cap its scope and runtime (for example, 3 endpoints in under 15 seconds).
Specify the exact health check or core user flow that must pass, and tell the AI not to include deep edge-case logic.

---
title: Finding and proving bugs
slug: finding-and-proving-bugs
summary: How to hunt for bugs you did not think of, turn them into repeatable proof, and verify the fix for real.
level: intermediate
terms: [edge-case, invariant, property-based-test, fuzzing, counterexample, replay-seed, reproduce, verify-empirically]
status: reviewed
updated: 2026-12-15
---

Hand-picked examples tend to catch only the bugs you already imagined. This set follows the path from spotting hidden assumptions to proving a fix works.
Start by noticing extreme inputs where code breaks (edge case) and stating the rules your system must never violate (invariant).
Then let machines search for violations using structured generated inputs (property-based test) or massive streams of malformed data (fuzzing).
When a check fails, isolate one failing case (counterexample) and record the seed that replays the same generated inputs (replay seed).
Finally, turn that failure into a reliable local trigger (reproduce) and confirm your fix by running the real code and observing the result (verify empirically).

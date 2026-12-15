---
term: fuzzing
slug: fuzzing
aliases: [fuzz testing, fuzzer]
fields: [testing-debugging, security, backend-database]
topics: [generative-testing, security-testing]
level: intermediate
short_definition: Feeding large volumes of random, unexpected, or malformed inputs into a program to trigger crashes, hangs, or security flaws.
example_prompt: "Set up a fuzzing harness for parseHeader in src/http/parser.ts that feeds random byte buffers for 30 seconds and fails on any uncaught exception or infinite loop."
vague_phrases:
  - throw garbage inputs at the parser to see if it crashes
  - bomb the endpoint with random bad data
  - test for crashes with weird malformed files
ai_mistake: Asked to test a parser against bad inputs, an AI typically writes five polite invalid strings instead of running an automated fuzzer that mutates real inputs thousands of times per second.
related: [counterexample, replay-seed, edge-case, reproduce]
confused_with:
  - slug: property-based-test
    difference: Fuzzing throws random or mutated inputs mainly to uncover crashes, hangs, or memory bugs, while property-based tests check domain-specific invariants on structured inputs.
english_example: "Five minutes of fuzzing our image decoder uncovered an out-of-bounds crash on a 14-byte file."
sources:
  - title: "Wikipedia: Fuzzing"
    url: "https://en.wikipedia.org/wiki/Fuzzing"
    supports: "definition; coined in a 1988 University of Wisconsin graduate class project (CS736) led by Prof. Barton Miller, published in 1990, crashing 25 to 33 percent of tested UNIX utilities"
status: reviewed
updated: 2026-12-15
---

## Explanation
Fuzzing automatically bombards a program with thousands of random, half-valid, or corrupted inputs while watching for crashes, hangs, memory leaks, or broken assertions.
Many modern fuzzers track which code paths each input reaches and mutate promising inputs to go deeper.
It is like shaking a locked box in every direction and poking every seam to see if anything rattles loose or breaks open.

## Why it exists
Programs that read untrusted input—like file parsers, network protocols, and APIs—must survive anything an attacker or broken client sends.
Manual tests only cover invalid inputs a developer thought of, leaving hidden crashes and security vulnerabilities in rarely reached branches.
Fuzzing explores large spaces of malformed input automatically and can reach branches that hand-written tests never touch.

## Where the name comes from
The term "fuzz" started in a 1988 graduate operating systems class project led by Professor Barton Miller at the University of Wisconsin, published in 1990.
His students fed streams of random characters ("fuzz") to standard UNIX command-line tools and crashed 25 to 33 percent of them.
Miller said he wanted a name that would evoke the feeling of random, unstructured data.

## When prompting AI
Say "fuzzing" or "fuzz harness" when testing parsers, decoders, or untrusted input handlers, and name the target function and failure oracle (no uncaught crash, no hang over 100ms).
Tell the AI to save any crashing input to a corpus folder so it becomes a permanent regression test.

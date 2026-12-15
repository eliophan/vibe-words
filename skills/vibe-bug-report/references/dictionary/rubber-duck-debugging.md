---
term: rubber duck debugging
slug: rubber-duck-debugging
aliases: [rubberducking, rubber ducking]
fields: [dev-slang, testing-debugging, vibe-coding]
topics: [debugging, working-style]
level: beginner
short_definition: Finding a bug by explaining your code step by step, aloud or in writing, to an object or a listener.
example_prompt: "Act as my partner for rubber duck debugging on src/sync.ts. Ask me one short question at a time about what each line is supposed to do instead of jumping straight to a fix."
vague_phrases:
  - talk through my code to find the bug
  - explain the bug out loud to spot it
  - walk me through what my code actually does
ai_mistake: When you paste buggy code, an AI usually guesses a fix immediately instead of helping you walk through your own assumptions step by step.
related: [eli5, rabbit-hole]
english_example: "Halfway through rubber duck debugging the loop, I realized the index started at 1 instead of 0."
sources:
  - title: "Wikipedia: Rubber duck debugging"
    url: "https://en.wikipedia.org/wiki/Rubber_duck_debugging"
    supports: "definition; origin from an anecdote in The Pragmatic Programmer by Andy Hunt and Dave Thomas about research assistant Greg Pugh carrying a rubber duck"
status: reviewed
updated: 2026-12-15
---

## Explanation
Rubber duck debugging means explaining your code step by step—in plain speech or writing—to a toy rubber duck on your desk until you spot your own mistake.
Think of proofreading an email by reading it out loud: your eyes skip over missing words, but your voice forces you to notice them.
The duck never answers, yet the act of slowing down and stating every assumption makes the bug jump out.

## Why it exists
When you read your own code silently, your brain fills in what you *meant* to write instead of what you *actually* wrote.
Explaining each line to someone who knows nothing about the code forces you to translate code back into plain logic, exposing the exact gap between intention and reality.
Using a duck—or an AI chat—gives you that reset without interrupting a busy teammate.

## Where the name comes from
The name refers to an anecdote in the book *The Pragmatic Programmer* by Andy Hunt and Dave Thomas. It mentions a research assistant, Greg Pugh, who carried a rubber duck and explained problems to it. The book notes that the listener does not need to say a word: explaining the code step by step is often enough to make the problem stand out.

## When prompting AI
Use an AI as an interactive rubber duck: tell it "do not write code yet—let me rubber duck debug this with you and ask me clarifying questions where my explanation sounds shaky."
This works especially well when you want to truly understand a tricky system rather than paste a blind patch.

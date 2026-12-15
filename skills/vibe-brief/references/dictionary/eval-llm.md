---
term: eval
slug: eval-llm
sense: testing AI output
aliases: [evals, evaluation, AI eval, LLM eval]
fields: [ai-agents, testing-debugging]
topics: [llm-reliability, testing]
level: intermediate
short_definition: A repeatable test that measures how well an AI system does a task, using fixed examples and a clear way to score the answers.
example_prompt: "Write an eval for the support bot: 50 questions in evals/support.jsonl with expected answers, a pass rate printed at the end, and a failure if it drops below 90%."
vague_phrases:
  - how do I know if the AI is getting better
  - test the AI's answers
  - compare two prompts fairly
ai_mistake: Without an eval, an AI judges its own change by trying one example, then reports that it works, while other cases quietly get worse.
related: [hallucination, grounding, temperature-llm, guardrails]
english_example: "Every prompt change must pass the eval before we merge it."
sources:
  - title: "GitHub: openai/evals"
    url: "https://github.com/openai/evals"
    supports: "evals as a framework for evaluating LLMs and systems built on them, with a registry of benchmarks and custom evals"
status: reviewed
updated: 2026-12-15
---

## Explanation
An eval is a test suite for AI behavior.
You collect example inputs, decide what a good output looks like, run the system, and get a score.
Then you can change a prompt or a model and see whether the score goes up or down.
Think of a driving test with a fixed route and checklist, so every driver is judged the same way.

## Why it exists
AI output can vary from run to run, and a single good-looking answer proves little.
A change that fixes one case often breaks another, and no one notices by reading a few chats.
Ordinary unit tests expect one exact answer, but a model may give many correct wordings.
So we need a way to measure quality over many examples, with rules for what counts as correct. That is an eval.

## Where the name comes from
"Eval" is short for "evaluation", the act of judging how good something is.
The OpenAI Evals project describes itself as a framework for evaluating LLMs and LLM systems.
The sources used here do not document who first used the short form. In programming, "eval" also names a function that runs code, which is a different idea.

## When prompting AI
Give the number of examples, the scoring rule and the passing score.
Ask for failing cases to be printed, so you can read them.

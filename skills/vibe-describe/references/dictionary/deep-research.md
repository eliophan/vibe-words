---
term: "deep research"
slug: deep-research
aliases: ["deep research mode"]
fields: ["ai-agents", "ai-writing-marketing"]
topics: ["agents", "research"]
level: intermediate
short_definition: "An AI mode that runs multi-step web research, reading many sources and producing a report, often taking minutes."
example_prompt: "Run deep research on open-source vector databases for a 10 million document search. Compare 4 options on cost, speed and hosting effort, cite each source, and end with a recommendation."
vague_phrases:
  - "make the AI research it properly"
  - "search many sites and write a report"
ai_mistake: "A normal chat reply answers from memory or one search, so the report has few sources and dated or invented details."
related: ["agent-ai", "grounding", "rag", "hallucination"]
sources:
  - title: "OpenAI, Introducing deep research"
    url: "https://openai.com/index/introducing-deep-research/"
    supports: "Deep research in ChatGPT is an agentic capability that conducts multi-step research on the internet, finding, analyzing and synthesizing many online sources into a report; it can take many minutes."
status: reviewed
updated: 2026-12-15
---

## Explanation
Deep research is a mode where the AI plans a search, reads many pages, and writes a report with sources. It works for longer than a normal chat reply. Think of a research assistant who goes to the library for an afternoon instead of answering from memory.

## Why it exists
On a hard question, each source can raise a new question or point to a better source. Research tools can follow those leads, compare what they find and cite the evidence in a report.

## Where the name comes from
“Deep” refers to the amount of investigation, and “research” means looking for evidence. OpenAI introduced a ChatGPT feature with this name in February 2025. The announcement does not document the history of the phrase.

## When prompting AI
State the question, the scope, the number of options, and the format of the report. Ask for citations for each claim. Then open the sources yourself for anything that matters, because a report can still be wrong.

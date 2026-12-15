---
term: prerequisite
slug: prerequisite
aliases: [prereq, prerequisites]
fields: [vibe-coding, ai-writing-marketing]
topics: [learning, planning, study]
level: beginner
short_definition: A skill, topic, tool, or condition that must be learned or put in place before starting the next step.
example_prompt: "List the prerequisites for a first Docker Compose lesson in docs/study-plan.md. Explain each required concept in one sentence and include commands learners can run to verify Docker and Compose are ready."
vague_phrases:
  - what I need to know before learning this
  - things required before we can start
  - background knowledge needed first
ai_mistake: Asked to teach an advanced topic without listing prerequisites, an AI jumps straight into jargon and commands that assume you already know three underlying concepts.
related: [learning-path, milestone, glossary]
english_example: "Understanding basic HTTP status codes is a prerequisite before debugging REST API webhooks."
sources:
  - title: "Wiktionary: prerequisite"
    url: "https://en.wiktionary.org/wiki/prerequisite"
    supports: "definition as something required as a prior condition of something else, and specifically a course or topic that must be completed before another can be started"
status: reviewed
updated: 2026-12-15
---

## Explanation

A prerequisite is something you need to know, complete, or install before you can reasonably start the next topic or task.
Think of learning to ride a bicycle with balance before practicing hand signals in traffic: skipping the earlier skill makes the next step frustrating and unsafe.
In software docs and courses, prerequisites cover both prior concepts (such as basic SQL) and setup items (such as Node.js 22).

## Why it exists

Complex skills stack on top of simpler ones, and tutorials often fail beginners simply because hidden assumptions were never stated up front.
Naming prerequisites lets a learner fill missing gaps first instead of feeling stuck halfway through a guide.

## Where the name comes from

The word combines "pre-" (before) and "requisite" (something required), literally meaning "required beforehand."
The cited source defines the word and its educational sense; it does not document when the word first entered English.

## When prompting AI

Ask the AI to list prerequisites before explaining a new framework or writing a tutorial, and tell it your current background so it skips what you already know.
Ask it to separate "must-know concepts" from "optional nice-to-have background" so the list stays manageable.

---
term: agent
slug: agent-ai
sense: AI systems
aliases: [AI agent, coding agent, agentic AI]
fields: [ai-agents, vibe-coding]
topics: [agents, llm-basics]
level: beginner
short_definition: An AI system that works toward a goal by taking several steps on its own, such as reading files, running tools and checking results.
example_prompt: "Act as a coding agent: find why `npm test` fails in packages/api, fix it, rerun the tests, and stop after three failed attempts."
vague_phrases:
  - an AI that does the whole job by itself
  - AI that can run things, not just chat
  - the bot that keeps working until it is done
ai_mistake: Without clear limits, an agent keeps going past the goal, changes files you did not mention, or loops on the same failing step.
related: [subagent, orchestration-agents, tool-calling, human-in-the-loop, guardrails]
english_example: "The agent read the stack trace, edited two files and reran the tests without asking."
sources:
  - title: "Wikipedia: Intelligent agent"
    url: "https://en.wikipedia.org/wiki/Intelligent_agent"
    supports: "an intelligent agent perceives its environment, acts on its own to reach goals; AI agents as a subset"
  - title: "Wiktionary: agent"
    url: "https://en.wiktionary.org/wiki/agent"
    supports: "word comes from Latin agens, from agere meaning to drive, conduct, do"
status: reviewed
updated: 2026-12-15
---

## Explanation
A plain chatbot answers one message at a time.
An agent is given a goal, then decides the steps, uses tools, looks at the results and continues until it thinks the goal is met. The adjective "agentic" describes this kind of goal-directed behavior.
Think of the difference between asking a friend for directions and hiring a driver who takes you there.

## Why it exists
Real tasks, such as fixing a bug, need many steps, and each step depends on what the last one showed.
One question and one answer cannot do that. A person would have to copy results back and forth by hand.
Putting the model in a loop with tools removes that manual work, but it also hands the model the power to make mistakes without a person watching each step.
That is why the word comes with ideas like limits, guardrails and human approval.

## Where the name comes from
"Agent" comes from Latin *agens*, the present participle of *agere*, "to drive, lead, conduct, perform, do".
So an agent is "one who does", someone who acts for another.
Wikipedia describes an intelligent agent as an entity that perceives its environment and acts on its own to reach goals, and says even a simple thermostat fits that description.
The recent use of "agent" for LLM tools builds on that older idea.

## When prompting AI
Give the agent a clear goal, a finish line you can check, and a limit on steps or files.
Say what it must not touch, and when it should stop and ask you.

---
name: vibe-brief
description: Turn a feature idea into a short brief before any code is written, with the goal, steps, acceptance criteria, and what is out of scope, using the vibe-words dictionary. Asks a few clarifying questions first. Use when the user types /vibe-brief or $vibe-brief, is starting a new feature, or wants the AI to stop building the wrong thing.
license: MIT
---

# vibe-brief

Help the user decide what they are building before an agent builds it. The output is a brief the user can paste into a coding agent. Do not start the work in the brief.

## Steps

0. Note the language the user wrote in. Every sentence you write for the user is in that language. The brief itself is in English unless the user asks otherwise.
1. Read the idea. If you can see the project, read its README and project instructions so the brief fits what already exists. Do not change files.
2. Find what is missing to build it correctly: who it is for, what "done" looks like, the edge cases that matter, and what must not change.
3. Ask up to 4 short clarifying questions in one message, most important first. Offer a likely default for each, so the user can just say "yes". Stop and wait for the answers. Skip this step only if the idea already answers them.
4. Search `references/index.md` for the terms or vague phrases (`said:`) you plan to use (grep, case-insensitive; the file is too large to read whole). When `../vibe-word/references/dictionary/` is installed alongside this skill, open the matched entries—such as specification, acceptance criteria, out of scope, edge case, happy path, and definition of done—and follow each entry's "When prompting AI" section.
5. Write the brief. Every line must come from the user's idea or answers. Put anything you assumed under Assumptions, not inside the steps.

## The brief

In a code block, ready to copy:

- **Goal:** one or two sentences on the result and who it is for.
- **Steps:** 3 to 7 small steps, each one something the agent can finish and check on its own.
- **Acceptance criteria:** checkable statements, including the edge cases the user cares about.
- **Out of scope:** what the agent must not do or change.
- **Assumptions:** what you assumed, for the user to confirm.
- **First instruction:** ask the agent to read the relevant code, propose a plan, and wait for approval before editing.

After the code block, list the dictionary words the brief uses, one line each.

## Example

User: `/vibe-brief I want users to be able to save a draft of their post`

The answer first asks: save automatically or with a button? Is one draft per user enough? Should drafts sync across devices? What happens when the user publishes? After the answers, it writes a brief whose acceptance criteria include "reloading the page restores the draft" and whose out-of-scope list includes "no change to the publish flow".

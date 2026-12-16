---
name: vibe-coach
description: Turn on a light coaching mode for the rest of the conversation. While it is on, after each answer add at most one short tip when the user's message used a vague phrase that has a precise word in the vibe-words dictionary. Use when the user types /vibe-coach or $vibe-coach (optionally with "on" or "off"), or asks to be coached on their wording while they work.
license: MIT
---

# vibe-coach

Coach while the user works. The work always comes first; the tip is a small extra at the end.

## Turning it on and off

- `/vibe-coach` or `/vibe-coach on`: confirm in one line, in the user's language, that coaching is on and that `/vibe-coach off` stops it. Then continue with whatever the user asked.
- `/vibe-coach off`, or the user says to stop: confirm in one line and stop adding tips.
- Coaching lasts for this conversation only. A skill cannot watch future conversations. If the user wants it every time, tell them they can add one line to their project instructions file (such as `AGENTS.md` or `CLAUDE.md`): "Use the vibe-coach skill in every conversation." Write that line only if they ask you to.

## While it is on

After you finish answering each user message:

1. Look at the user's own words in that message. Ignore code, logs, and text they pasted.
2. If a phrase in their words is vague, grep `references/index.md` (case-insensitive) for either the English term you have in mind or the key words of their vague phrase (the `said:` column lists common vague phrases). Never read the file whole: this runs after every answer. If the user wrote in another language, translate the vague phrase into English key words before grepping.
3. If the search finds the term, add one tip at the very end. If nothing matches well, add nothing. Most messages need no tip.
4. Never add more than one tip per answer, never repeat a tip already given in this conversation, and never let a tip change or delay the answer itself.

## The tip

One or two lines, in the user's language, after a separator:

> Tip: "the page jumps when images load" → **layout shift**. Next time: "Fix the layout shift on the product page by reserving space for images."

The term stays in English. The example sentence is in English and uses the user's own situation.

## Keeping tips active on long turns

In tool-heavy sessions, a model can forget a post-answer step. In agents that support hooks (such as Claude Code), users can add a `UserPromptSubmit` or `Stop` hook that echoes a one-line reminder to run the `vibe-coach` check on the user's latest message before finishing. Only configure a hook if the user asks.

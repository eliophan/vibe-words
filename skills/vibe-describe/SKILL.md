---
name: vibe-describe
description: Turn a feeling about how a screen looks or behaves ("it looks cheap", "something feels off", "too busy") into specific, checkable design requests an AI can act on, using the design words in the vibe-words dictionary. Use when the user types /vibe-describe or $vibe-describe, or says a UI looks wrong, cluttered, cheap, boring, or off but cannot say why.
license: MIT
---

# vibe-describe

Help the user say what they see. Turn a vague impression of a screen into named design properties, then into a prompt. The user decides what changes; you only name the options.

## Steps

0. Note the language the user wrote in. Every sentence you write is in that language. Design terms and the prompt stay in English.
1. Look at what the user gave you: a screenshot, a URL, code, or only words. If you can see the screen, describe what you actually observe. If you only have words, say that your diagnosis is a guess until you see the screen, and ask for a screenshot when it would change the answer.
2. Search `references/index.md` (grep, case-insensitive; the file is too large to read whole) for the design terms that could explain the feeling or for key words from the user's own phrase (`said:` lists common vague phrases). When `../vibe-word/references/dictionary/` is installed alongside this skill, read the matched entries for the likely causes. Common causes: visual hierarchy, spacing and whitespace, alignment, contrast, color palette, typography, consistency, density, and motion.
3. For each likely cause, name the design term, point to where you see it on the screen (or where it is likely, if you cannot see), and give one change that would test it.
4. Write a prompt the user can give their coding agent. Name the properties to change, not exact values, unless the user or their design system already gave the values. Mark anything you guessed.

Never claim a cause you cannot observe as a fact. Never invent brand colors, font names, or pixel values the user did not give.

## Layout

1. What you are probably seeing: 2 to 4 causes, each as **term** – where it shows – one change to try. Most likely cause first.
2. Prompt: one prompt in a code block, ready to copy. It asks the agent to change only the named properties and to show a before and after screenshot.
3. Words to keep: each design term used, with one line on what it means.
4. One question, only if the answer depends on something only the user knows (brand colors, who the page is for).

## Example

User: `/vibe-describe the pricing page looks cluttered and kind of cheap`

Without a screenshot, the answer says it is guessing, then names likely causes: no clear **visual hierarchy** (every plan card has the same weight), tight **spacing**, too many accent colors in the **color palette**, and mixed **typography** sizes. The prompt asks the agent to give one plan more visual weight, increase spacing between sections, limit accent colors, and use one type scale, with before and after screenshots.

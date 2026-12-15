---
term: TIL
slug: til
aliases: [today I learned]
fields: [dev-slang, ai-writing-marketing]
topics: [communication, learning]
level: beginner
short_definition: Short label meaning "today I learned", used to share a small, useful fact or trick you just discovered.
example_prompt: "Turn the git bisect command we just used into a short 4-line TIL note I can post in team chat, including the exact command and why it worked."
vague_phrases:
  - neat thing I just found out
  - quick tip I learned today
  - short learning note to share
ai_mistake: When asked to document a small discovery, an AI tends to write a full tutorial page instead of a crisp, scannable TIL note that teammates can read in 15 seconds.
related: [tldr, eli5, gotcha]
english_example: "TIL you can pass `--amend --no-edit` to git commit to fold a forgotten file into the last commit."
sources:
  - title: "Wiktionary: TIL"
    url: "https://en.wiktionary.org/wiki/TIL"
    supports: "initialism of 'today I learned', used in internet and Reddit slang to introduce a newly learned fact"
status: reviewed
updated: 2026-12-15
---

## Explanation
TIL stands for "Today I Learned." Developers use it in chat, blogs, or short markdown repos to share a tiny, practical discovery—like a hidden CLI flag or a surprising language quirk.
Think of sticking a helpful recipe tip on a shared kitchen fridge: it takes ten seconds to read and saves the next person twenty minutes.
It celebrates learning in public without needing to write a long article.

## Why it exists
Most useful programming knowledge comes in small pieces—one flag, one error message, one shortcut—that are too small for a formal doc yet too valuable to forget.
Without a lightweight way to share those nuggets, teammates keep rediscovering the same tricks on their own.
A TIL lowers the bar so anyone, senior or junior, can share a quick win in two sentences.

## Where the name comes from
TIL is an initialism of the plain English phrase "today I learned."
Wiktionary labels it internet and Reddit slang. The cited source does not say who first used it or when.

## Example
```text
TIL: `git switch -` jumps back to your previous branch, just like `cd -` in the shell.
```

## When prompting AI
Ask the AI to "summarize this fix as a 3-line TIL" at the end of a debugging session so you capture the takeaway cleanly for your notes or team channel.
Include who will read it (for example, "teammates who know Git basics") so it skips obvious background.

---
name: vibe-explain
description: Re-explain a jargon-heavy AI answer in plain words in the user's own language, and list the technical terms in it that are worth learning, using the vibe-words dictionary. Use when the user types /vibe-explain or $vibe-explain, says they do not understand the last answer, or pastes an AI answer full of technical words.
license: MIT
---

# vibe-explain

Make an answer the user already has understandable, and turn its jargon into words they can learn. Explain; do not redo the work in the answer.

## Steps

0. Note the language the user wrote in, or the one they asked for. Every sentence you write is in that language. Technical terms stay in English.
1. Take the text to explain: the text the user pasted, or otherwise the last AI answer in this conversation. If there is neither, ask the user to paste it.
2. Find what the answer actually says: what happened, what was changed or proposed, and what the user is expected to do next. Keep every fact. Do not add new claims, and do not correct the answer unless it contradicts itself; if it does, say so plainly.
3. Search `references/index.md` for the technical terms in the text (grep, case-insensitive; the file is too large to read whole). When `../vibe-word/references/dictionary/` is installed alongside this skill, open the entries for the 3 to 6 terms that matter most for understanding this answer.
4. Write the layout below.

If a term is not in the index, you may still explain it in one line, marked "not in vibe-words yet". Never invent a source or a link.

## Layout

1. In plain words: the answer re-told in 3 to 6 short sentences, with an everyday comparison when one helps. No jargon left unexplained.
2. What to do next: one or two lines, only if the answer asked the user to do or decide something.
3. Words in this answer: a table with the term (in English), its meaning in one line taken from the entry, and why it mattered in this answer. Dictionary terms first.
4. One question worth asking the AI next, if the answer left something open.

Keep it shorter than the text it explains.

## Example

User: `/vibe-explain` after an agent wrote "The flaky test was caused by a race condition between the cache warm-up and the first request; I added an await so the handler is idempotent on retry."

The answer says in plain words that the test failed only sometimes because two things started at the same moment and the order changed from run to run, and that the agent now waits for the first one to finish. It then lists **flaky test**, **race condition** and **idempotent** with one line each.

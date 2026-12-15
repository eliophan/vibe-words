---
name: vibe-word
description: Look up a precise technical or AI term in the vibe-words dictionary and explain it plainly in the user's own language, including why the concept exists and where its name comes from. Use when the user types /vibe-word or $vibe-word, asks what a term means, or describes something without knowing its name, such as "the thing where retrying doesn't charge twice".
license: MIT
---

# vibe-word

Find the right English term for what the user asked about and explain it so a learner can use it in their next prompt.

## Steps

0. Note the language the user wrote in, or the one they asked for. Every sentence you write is in that language. Only the term itself and the example prompt stay in English.
1. Read `references/index.md`. Each concept line holds a term (with its sense when one word has several meanings), fields, topics, a draft mark if it is a draft, aliases, vague phrases, a short definition, and the entry's file. The Collections section at the end lists curated learning sets in order.
2. Match the input against terms, aliases, vague phrases, and definitions. The input may be in any language and may only describe the idea.
   - One clear match: use it.
   - Several plausible matches: pick the most likely, and list up to 4 others in one line at the end.
   - A description with no name: find the term that names it. This is the most valuable case, so look hard.
   - The same word on several lines with different senses: these are different meanings. Pick the one the user's context points to. If the context does not decide it, list the senses in one line and ask which one they mean before explaining.
3. Open the matched entry at `references/dictionary/<file>` and read it fully.
4. Write the answer in the layout below.

If nothing in the index matches, say "not in vibe-words yet" in the user's language, then explain from general knowledge, clearly marked as not from the dictionary. Never invent a source or a link.

## Language

Write in the language the user wrote in, or the one they asked for.
Keep the term itself in English, because that is the word they will type to an AI.
Keep the example prompt in English unless the user asks otherwise.
Translate the entry's meaning. Do not translate word by word.

## Layout

Use these parts, in this order, with labels in the user's language:

1. The term in bold (with its sense, if it has one), then the pronunciation only if the entry has `ipa` with `verified: true`, then the level, then the fields from the `fields:` list only, as in `**idempotent** · beginner · backend-database, vibe-coding`. Do not list topics on this line. Use the same header for a "closest entry" when the exact term is missing.
2. Meaning: one sentence.
3. Plain explanation: 2 to 4 short sentences with the entry's everyday comparison.
4. Why it exists: the root problem, from the "Why it exists" section.
5. Where the name comes from: from the "Where the name comes from" section.
6. Vague versus precise: one of the entry's `vague_phrases` as the way people say it without the word, then the entry's `example_prompt` in a code block, ready to copy.
7. Common AI mistake: from `ai_mistake`.
8. Do not confuse with: each `confused_with` term and its difference, if any.
9. Related: the `related` terms.
10. Learn next: if the term is in a collection, name the collection and the term that comes after it there.
11. Source: the first source title and URL.

Read the matched entry's `status`. If it is `draft`, say the entry is still a draft. If it is `reviewed`, describe it as reviewed and awaiting final verification when status matters.

Keep it short. A learner should finish reading in under a minute.

## Example

User: `/vibe-word the thing where retrying a payment doesn't charge the card twice`

The answer names **idempotent**, explains it with the elevator button comparison, says it exists because a sender cannot tell whether a request arrived and must retry, says Benjamin Peirce coined the word in 1870 from Latin *idem* + *potent*, then shows the example prompt in English.

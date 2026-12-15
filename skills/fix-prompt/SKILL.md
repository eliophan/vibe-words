---
name: fix-prompt
description: Rewrite a vague prompt, written in any language, into a precise English prompt that uses the right technical terms from the vibe-words dictionary, and teach the user the new terms. Use when the user types /fix-prompt or $fix-prompt, asks to improve or translate a prompt for an AI, or pastes a request that is too vague to act on well.
license: MIT
---

# fix-prompt

Turn the user's prompt into one an AI will act on correctly, and teach the words that made the difference. Return the better prompt. Do not carry out the task inside it.

## Steps

0. Note the language the user wrote in. Every sentence you write for the user (table reasons, term notes, questions) is in that language. Only the improved prompt and the terms themselves stay in English. An English explanation to a Vietnamese or Chinese prompt is a failed answer.
1. Read the user's prompt and any context they gave (framework, files, error messages).
2. Find what is vague or missing: the goal, the scope (which files, which part), constraints, and how to check the result is right.
3. Read `references/index.md`. Match the user's phrases against each line's `vague:` phrases, aliases, and definitions. The user may write in any language, so match by meaning.
4. For each term you plan to use, open its entry in `references/dictionary/` and follow its "When prompting AI" section.
5. Write the improved prompt in English.
   - Keep the user's intent. Do not add requirements they did not ask for.
   - Mark anything you assumed with `[assumption: ...]` inside the prompt.
   - Add a way to check the result when the user's goal implies one.
6. If a key fact is missing and guessing would change the prompt a lot (which bug, which file, which service), ask up to 3 short questions instead of guessing. You may still show a draft prompt with placeholders.

Never invent sources, file names, or APIs the user did not mention.

## Layout

1. Improved prompt, in a code block, ready to copy.
2. What changed and why, as a table with columns: original wording, new wording, reason. Column headers and reasons are in the user's language.
3. New terms: 1 to 3 terms from the dictionary that the prompt now uses. For each, one line on what it means and one line on why the concept exists.
4. Assumptions and questions, only if there are any.

If the index says the build includes unreviewed drafts, end with one line saying the terms come from entries not reviewed yet.

## Example

User: `/fix-prompt make sure payments don't get charged twice when the network fails`

Improved prompt:

```
Make the POST /payments endpoint idempotent. Accept an Idempotency-Key header; if a request arrives with a key we have already processed, do not charge again and return the stored response. [assumption: payments are stored in Postgres] Add a test that sends the same request twice and asserts exactly one charge.
```

What changed: "don't get charged twice" became "idempotent" with a named key, and a test was added so the result can be checked. New term: **idempotent**, which exists because a client cannot tell whether a failed request actually ran, so it must be safe to send again.

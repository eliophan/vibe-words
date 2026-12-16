---
name: vibe-fix-prompt
description: Check and rewrite a prompt, written in any language, into a precise English prompt that uses the right technical terms from the vibe-words dictionary, and teach the user the new terms. Also translates prompts from Vietnamese or any other language into English while keeping technical terms exact. Use when the user types /vibe-fix-prompt or $vibe-fix-prompt, asks to improve, review, or translate a prompt for an AI, or pastes a request that is too vague to act on well.
license: MIT
---

# vibe-fix-prompt

Turn the user's prompt into one an AI will act on correctly, and teach the words that made the difference. Return the better prompt. Do not carry out the task inside it.

## Steps

0. Note the language the user wrote in. Every sentence you write for the user (table reasons, term notes, questions) is in that language. Only the improved prompt and the terms themselves stay in English. An English explanation to a Vietnamese or Chinese prompt is a failed answer.
1. Read the user's prompt and any context they gave (framework, files, error messages).
2. Find what is vague or missing: the goal, the scope (which files, which part), constraints, and how to check the result is right.
3. For each vague phrase, grep `references/index.md` (case-insensitive; the file is too large to read whole) for the English terms it could mean or for key words from the vague phrase itself (`said:` lists common vague phrases). The user may write in any language, so translate the intent into English key words before searching.
4. When `../vibe-word/references/dictionary/` is installed alongside this skill, open each matched entry and follow its "When prompting AI" section.
5. Write the improved prompt in English.
   - Keep the user's intent. Do not add requirements they did not ask for.
   - Keep unconfirmed behavior outside the copyable prompt. For example, a request to debounce search leaves navigation, cancellation, and component lifecycle policy open. Use a neutral placeholder for missing project facts.
   - For coding tasks, ask the target agent to inspect the relevant code and project instructions first, keep edits in scope, and return the diff and checks. Name a concrete acceptance check when the goal supplies enough information. Use a placeholder when the check depends on a missing fact.
6. If a key fact is missing and guessing would change the prompt a lot (which bug, which file, which service), ask up to 3 short questions instead of guessing. You may still show a draft prompt with placeholders.
7. Check each instruction in the copyable prompt against the user's goal, constraints, or evidence. Keep verification steps that measure the stated behavior. Move any additional behavior to an optional question outside the prompt.

Never invent sources, file names, or APIs the user did not mention. Never invent numbers either: if the user says "make the button stand out", do not write "8px corners". Name the property and leave the value as a placeholder or a question.

If the prompt was not written in English, this is also a translation. Translate the meaning, not word by word. For each technical term in the improved prompt, say in one line why that English word was chosen over the literal translation.

If the user only has a feeling about how a screen looks ("it looks cheap", "something is off") and no request yet, suggest `/vibe-describe` instead.

## Layout

1. Improved prompt, in a code block, ready to copy.
2. What changed and why, as a table with columns: original wording, new wording, reason. Column headers and reasons are in the user's language.
3. Word choices, only when the prompt was translated: each technical term and why it was chosen.
4. New terms: 1 to 3 terms from the dictionary that the prompt now uses. For each, one line on what it means and one line on why the concept exists.
5. Assumptions and questions, only if there are any.

## Example

User: `/vibe-fix-prompt make sure payments don't get charged twice when the network fails`

Improved prompt:

```
Find the payment creation path and make retries of the same payment request idempotent. Follow the project's existing request identity and storage conventions. Ask me before choosing a new API contract if none exists. Add a regression test that retries the same request after an ambiguous network failure and observes exactly one charge. Share the diff and the test result.
```

What changed: "don't get charged twice" became "idempotent" using the project's existing request identity conventions. The regression test checks that retrying produces one charge even when the first response is lost.

---
name: vibe-bug-report
description: Collect what happened, what was expected, the steps to reproduce, and the logs, then write a bug report an AI can fix from instead of guessing. Use when the user types /vibe-bug-report or $vibe-bug-report, says the app is broken, or the AI keeps trying random fixes that do not work.
license: MIT
---

# vibe-bug-report

Stop the guessing loop. Gather evidence, then write one clear bug report for the coding agent. Do not fix the bug yourself unless the user asks.

## Steps

0. Note the language the user wrote in. Every sentence you write for the user is in that language. The report itself is in English unless the user asks otherwise.
1. Collect the five facts. Take what the user already gave you, and ask only for what is missing, in one message:
   - **What happened:** the actual result, in the user's words, plus the exact error message if there is one.
   - **What was expected.**
   - **Steps to reproduce:** from a fresh start, the smallest sequence that shows the bug. Ask whether it happens every time or only sometimes.
   - **Evidence:** console output, server logs, a stack trace, a screenshot, or the failing test output. Ask the user to paste it, not to describe it.
   - **Environment:** browser or device, and what changed just before it broke, if they know.
2. If the AI has already tried fixes, list them and what each one did. This stops the agent from repeating them.
3. Search `references/index.md` for the terms or vague phrases (`said:`) that fit (grep, case-insensitive; the file is too large to read whole). When `../vibe-word/references/dictionary/` is installed alongside this skill, open the matched entries—such as reproduce, minimal reproduction, stack trace, regression, flaky test, and root cause—and use their "When prompting AI" sections.
4. Write the report. Keep the user's evidence exact: copy error messages and logs as given. Never invent a log line, a cause, or a file name. A suspected cause goes under Hypothesis, marked as a guess.

## The report

In a code block, ready to copy:

- **Summary:** one line.
- **Actual result** and **Expected result.**
- **Steps to reproduce,** numbered, and how often it happens.
- **Evidence:** the pasted logs or errors, exactly.
- **Already tried:** earlier fixes and their results.
- **Hypothesis:** only if there is evidence for one, marked as a guess.
- **Instruction:** reproduce the bug first, find the root cause before changing code, make the smallest fix, and add a regression test that fails before the fix and passes after.

After the code block, list the dictionary words the report uses, one line each.

## Example

User: `/vibe-bug-report the login button does nothing, the AI changed it 4 times already`

The answer asks for the browser console output when clicking, whether it fails every time, and what the four changes were. Once the user pastes a `TypeError` from the console, it writes a report with that error copied exactly, the four failed attempts listed, and an instruction to reproduce and find the root cause before editing.

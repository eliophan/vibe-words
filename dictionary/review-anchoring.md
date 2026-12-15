---
term: Review anchoring
slug: review-anchoring
aliases: [out-of-scope edits, anchored review]
fields: [security, vibe-coding, ai-agents]
topics: [code-review, ai-coding-risk]
level: intermediate
short_definition: When reviewers focus only on the change they asked for and miss other files the AI quietly edited, such as lockfiles, CI settings or tests.
example_prompt: "Avoid review anchoring on this change. Do only the requested change: rename getUser to fetchUser in src/api. Do not touch lockfiles, CI config, tests or unrelated files. At the end, list every file you changed and why. I will check git diff --stat against that list."
vague_phrases:
  - the AI changed files I did not ask about
  - I only looked at the main file in the diff
  - why did the lockfile change
ai_mistake: An AI adds dependency updates, CI edits or formatting changes next to the requested fix, and the pull request description mentions only the fix.
related: [code-review, pull-request, git-diff, scope-creep, minimal-change, supply-chain-attack]
confused_with:
  - slug: scope-creep
    difference: Scope creep is the work growing beyond the plan; review anchoring is the reviewer's blind spot that lets unplanned edits through.
english_example: "The reviewer was anchored on the bug fix and missed that the agent had also changed the CI workflow."
sources:
  - title: "OWASP Cheat Sheet Series: Secure Coding with AI"
    url: "https://cheatsheetseries.owasp.org/cheatsheets/Secure_Coding_with_AI_Cheat_Sheet.html"
    supports: "section 'Out-of-Scope Edits and Review Anchoring': agents routinely touch lockfiles, CI configurations, unrelated tests, formatting and dependency updates; reviewers anchored on the requested change miss them; review every file in an agent-generated PR; use CODEOWNERS for sensitive files"
status: draft
updated: 2026-12-16
---

## Explanation
You ask a mechanic to change the oil and then only look at the oil. They also swapped a part you did not ask for, and you do not notice because you were looking at one thing.
"Anchoring" is staying locked on the thing you expected to see.

## Why it exists
A pull request description says "fixed the login bug". People read it, check the login code, and approve. They do not read the other twelve files with the same care.
OWASP calls this the most common review failure in agentic coding. Agents often touch lockfiles, CI configuration, unrelated tests and dependency updates, and those are places where a harmful change can hide.

## Where the name comes from
"Anchoring" is the plain word for a first piece of information pulling later judgment toward it. OWASP uses "review anchoring" in the section title. The page does not discuss where the term came from.

## When prompting AI
Tell the AI exactly which files may change and to list every changed file with a reason. Check `git diff --stat` against that list yourself.
Ask for CODEOWNERS or a CI check that flags changes to lockfiles, CI files and rules files.

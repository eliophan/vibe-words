---
name: setup
description: Prepare a repository for AI-assisted coding or onboard a learner to their first task with vibe-words. Use when the user asks for /setup or wants the AI to understand an existing codebase before changing it.
license: MIT
---

# Setup

Help the learner prepare one coding task in their own language. Keep technical terms and any copyable coding prompt in English unless requested otherwise.

1. Find the repository and the user's goal. If access is missing, ask for the project instructions, run command, and expected change. Work with whatever is available.
2. Read the nearest project instructions and the README. Locate the normal run, test, lint, and type-check commands in manifests or CI. Give file references for what you find.
3. Identify the smallest confirmed entry point and a check for the desired behavior. If the implementation is missing, say what is missing and what to locate next. Inspect Git state when possible so the learner can protect existing edits.
4. Return a short setup summary and a copyable first prompt. Include the goal, relevant context, scope, acceptance check, and the expected diff or test report. Leave unverified commands clearly marked.
5. Check that each instruction in the prompt follows from the user's request or existing repo behavior. If a missing product decision would change the implementation, put it in an open question and make the prompt stop at inspection until it is answered. For example, an unspecified discount order stays open. Do not pick a tax order, add a customer tier, change the API, or mandate test-first development to fill the gap.

When a term would help the learner understand the setup, open `references/index.md` and the matched entry. Mark a term as draft when its entry says `status: draft`.

Setup is an inspection step by default. Report commands you found and their expected effects. Run project commands, install tools, or change files when the learner has authorized that action.

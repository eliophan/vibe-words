---
term: "merge conflict"
slug: merge-conflict
fields: [vibe-coding, deploy-ops, frontend-ui, backend-database]
topics: [version-control, git]
level: beginner
short_definition: "A disagreement between changes that Git cannot combine automatically."
example_prompt: "Resolve the merge conflict in src/cart.ts by keeping the rounding fix and the empty cart check, then run the cart tests."
vague_phrases:
  - "Git cannot combine these edits"
  - "both people changed this line"
ai_mistake: "The AI chooses one side wholesale and loses a fix from the other branch."
related: [merge-git, rebase]
sources:
  - title: "GitHub on merge conflicts"
    url: "https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/addressing-merge-conflicts/about-merge-conflicts"
    supports: "Examples of incompatible edits that need manual resolution."
status: reviewed
updated: 2026-12-15
---

## Explanation
A conflict can happen when two branches edit the same line in different ways. It is like receiving two corrections for the same sentence and having to write one sentence that keeps both authors' intent. Git stops so a person can decide what the result should be.

## Why it exists
Git combines changes by comparing each side with their common starting version. When both sides change the same lines, or one side edits a file the other deletes, Git has no safe rule for choosing the result. Only someone who knows what each change was for can write the combined version.

## Where the name comes from
The merge is the attempted combination. The conflict is the disagreement that prevents Git from choosing a result on its own. The cited documentation does not give a naming history for this usage.

## When prompting AI
Name the files and the behavior that should survive from each side. Ask the AI to inspect the surrounding code and verify the combined result with tests.

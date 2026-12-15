---
term: "cherry-pick"
slug: cherry-pick
sense: "version control"
aliases: ["git cherry-pick"]
fields: [vibe-coding, deploy-ops, frontend-ui, backend-database]
topics: [version-control, git]
level: intermediate
short_definition: "Applying the changes from selected existing commits to another line of development, usually as new commits."
example_prompt: "On release/2.4, cherry-pick abc1234 from main and run the cart tests that cover the fix."
vague_phrases:
  - "bring over only that fix"
  - "copy this one change to the release branch"
ai_mistake: "The AI merges main into the release branch and inherits changes unrelated to the fix."
related: [commit-git, branch-git]
sources:
  - title: "Git reference for git cherry-pick"
    url: "https://git-scm.com/docs/git-cherry-pick"
    supports: "Applies changes from selected commits"
  - title: "Wiktionary on cherry-pick"
    url: "https://en.wiktionary.org/wiki/cherry-pick"
    supports: "Fruit-picking metaphor for choosing selected items."
status: reviewed
updated: 2026-12-15
---

## Explanation
Git takes the change introduced by a chosen commit and applies it to the current branch. It is like copying a single recipe correction into an older cookbook edition. Differences in the target files can still require manual resolution.

## Why it exists
A fix often needs to reach a release branch while other work on the source branch is still unfinished. The change and the source branch history are different units of work. Cherry-picking selects only the commits needed on the target.

## Where the name comes from
Cherry-picking uses the image of picking selected cherries out of a group. In Git, the items you select are commits.

## When prompting AI
Name the source commit IDs and target branch. Ask the AI to flag any dependency on an earlier commit and run checks on the target after applying the fix.

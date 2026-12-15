---
term: "force push"
slug: force-push
aliases: ["git push --force", "force-with-lease"]
fields: [vibe-coding, deploy-ops]
topics: [version-control, git]
level: intermediate
short_definition: "Overwriting a remote branch with local history that is not a fast-forward descendant, which can discard commits already on the remote."
example_prompt: "Rebase my feature branch onto origin/main, verify the tests pass, and wait for my approval before running git push --force-with-lease."
vague_phrases:
  - "overwrite the branch on GitHub with my local branch"
  - "push after I rebased or amended commits"
  - "make the remote match my rewritten history"
ai_mistake: "An AI runs git push --force blindly when a push fails, erasing a teammate's commits from the remote branch."
related: [git-push, rebase, git-reset, fast-forward]
sources:
  - title: "Git reference for git push"
    url: "https://git-scm.com/docs/git-push"
    supports: "--force disables non-fast-forward safety checks and can lose remote commits; --force-with-lease overrides only when the remote branch still matches the expected commit."
updated: 2026-12-16
---

## Explanation
Normally `git push` refuses to upload commits if your local branch does not sit cleanly on top of the remote branch's history. A force push (`--force` or `--force-with-lease`) overrides that safety check and replaces the remote branch with your local branch. It is like overwriting a shared cloud document with your local draft instead of merging edits—anyone else's newer changes on the server vanish from that branch.

## Why it exists
After you rebase a feature branch, amend a commit message, or scrub sensitive data from history, your new commits have new hashes and are no longer descendants of what you previously pushed. Force pushing lets you update a personal PR branch with the rewritten history, while `--force-with-lease` adds a check that nobody else pushed new commits behind your back.

## Where the name comes from
"Force" comes from the `--force` flag passed to `git push`, overriding Git's normal rule against rewriting shared remote history.

## When prompting AI
Never allow `--force` on `main` or shared branches. When updating a rebased personal branch, ask for `--force-with-lease` instead of `--force`, and require the agent to confirm before running it.

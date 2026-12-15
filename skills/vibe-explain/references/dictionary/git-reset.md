---
term: "git reset"
slug: git-reset
aliases: ["reset branch", "git reset --hard"]
fields: [vibe-coding, deploy-ops]
topics: [version-control, git, recovery]
level: intermediate
short_definition: "A command that moves the current branch pointer to another commit, optionally resetting the staging area and working files."
example_prompt: "Show git log -n 5 first, then run git reset --soft HEAD~1 so my last commit is undone while all edited files remain staged."
vague_phrases:
  - "move my branch back to an earlier commit"
  - "undo my last local commit"
  - "wipe my local changes back to match main"
ai_mistake: "An AI runs git reset --hard immediately and permanently deletes uncommitted edits you still needed."
related: [commit-git, staging-area, force-push, stash-git]
confused_with:
  - slug: git-revert
    difference: "Git reset moves the branch pointer and can rewrite history or overwrite working files; git revert adds a new commit that undoes an earlier commit without rewriting history."
sources:
  - title: "Git reference for git reset"
    url: "https://git-scm.com/docs/git-reset"
    supports: "Changes which commit HEAD points to, with --soft keeping index and working tree, --mixed updating only the index, and --hard overwriting tracked files in the working tree."
updated: 2026-12-16
---

## Explanation
Running `git reset` moves your current branch pointer backward or forward to a chosen commit, and its mode decides what happens to your staged index and files on disk. `--soft` keeps your edits staged, `--mixed` (the default) unstages them while keeping the files on disk, and `--hard` overwrites tracked files to match the target commit. Think of moving a bookmark back in a notebook: `--soft` keeps your loose sticky notes ready, while `--hard` erases the pages after that bookmark.

## Why it exists
When you commit too early locally, stage the wrong files, or want to discard a local experiment, you often want to rewind your branch pointer rather than adding another commit on top. Having separate soft, mixed, and hard modes lets you choose between rewinding history cleanly and wiping the working tree.

## Where the name comes from
"Reset" means setting something back to an earlier state—here resetting `HEAD`, the staging area, or working files to match a target commit.

## When prompting AI
Always name the mode (`--soft`, `--mixed`, or `--hard`) and the target commit, and require `git status` and confirmation before allowing `--hard`, because uncommitted edits lost to `--hard` cannot be recovered from Git.

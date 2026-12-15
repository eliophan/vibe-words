---
term: "lockfile"
slug: lockfile
aliases: ["lock file", "package-lock.json"]
fields: [vibe-coding, deploy-ops, frontend-ui, backend-database]
topics: [dependencies, reproducibility]
level: beginner
short_definition: "An auto-generated file recording the exact resolved version of every package installed so teammates and CI match."
example_prompt: "Fix the failing test without changing package.json or the lockfile, and check git diff --stat to confirm neither changed."
vague_phrases:
  - "the big generated file like package-lock.json or pnpm-lock.yaml"
  - "keep exact dependency versions the same on CI and my laptop"
  - "why npm ci needs package-lock.json committed"
ai_mistake: "An AI modifies or deletes the lockfile silently during an unrelated task, pulling in newer transitive packages or triggering supply-chain risk."
related: [package-manager, dependency, npm, supply-chain-attack]
sources:
  - title: "npm Docs: package-lock.json"
    url: "https://docs.npmjs.com/cli/v10/configuring-npm/package-lock-json"
    supports: "Automatically generated file describing the exact dependency tree so teammates, deploys, and CI install identical dependencies without committing node_modules."
updated: 2026-12-16
---

## Explanation
A lockfile (such as `package-lock.json`, `pnpm-lock.yaml`, or `uv.lock`) is a machine-maintained manifest pinning the exact version and checksum of every direct and nested package installed in your project. Think of a detailed packing list generated after filling a crate: `package.json` asks for "approx v4.x," while the lockfile records the exact `4.2.3` build inside so another machine installs the identical tree. You commit the lockfile instead of committing `node_modules`.

## Why it exists
Version ranges like `^1.2.0` allow newer minor or patch releases to install tomorrow than installed today. Without a lockfile, CI, production builds, or a teammate's laptop can silently pick up a broken or tampered transitive release even though `package.json` never changed.

## Where the name comes from
"Lock" + "file" literally means a file that locks floating dependency ranges down to exact installed versions.

## When prompting AI
Tell the AI never to hand-edit a lockfile and never to alter it unless you asked to add, update, or remove a dependency; use `npm ci` in CI so the lockfile is honored strictly.

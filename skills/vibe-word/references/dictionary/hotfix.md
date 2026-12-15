---
term: "hotfix"
slug: hotfix
fields: [deploy-ops, vibe-coding, backend-database, frontend-ui]
topics: [release-management, recovery]
level: beginner
short_definition: "An urgent software change that fixes a serious problem in a version already in use."
example_prompt: "Prepare a hotfix for the checkout crash on release/2.4, with a regression test for an empty cart."
vague_phrases:
  - "make an emergency patch for live"
  - "fix this before the next release"
ai_mistake: "The AI includes unrelated main-branch features and makes the emergency release harder to verify."
related: [rollback-deploy, cherry-pick]
sources:
  - title: "Vincent Driessen on Git branching"
    url: "https://nvie.com/posts/a-successful-git-branching-model/"
    supports: "Use of hotfix branches for urgent repairs to the live production version."
status: reviewed
updated: 2026-12-15
---

## Explanation
A hotfix addresses an urgent bug in software people already use. It is like calling a plumber to stop a leak today while a larger renovation is still planned. The work often starts from the version that is actually running.

## Why it exists
Normal release work can contain several changes that are still in progress. A live failure cannot always wait until that bundle is ready. An isolated repair lets the team restore the affected behavior without depending on unfinished work.

## Where the name comes from
Hot suggests an active, urgent problem. Fix is the repair to the live version, as in the hotfix branch described by Driessen. The cited documentation does not give a naming history for this usage.

## When prompting AI
Give the AI the affected version, the exact symptom, and the smallest behavior that must change. Include the reproduction and the test that will show the fix works.

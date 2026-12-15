---
term: "app store review"
slug: app-store-review
fields: ["deploy-ops", "frontend-ui"]
topics: ["mobile", "releases"]
level: intermediate
short_definition: "The process a mobile marketplace uses to assess an app submission against its rules before approving it for distribution."
example_prompt: "Prepare the iOS build for app store review. Write reviewer steps for signing into the demo account and opening a paid feature. Check the build, support URL, and demo backend before submission."
vague_phrases: ["get the iOS build ready to publish", "make sure reviewers can get past login"]
ai_mistake: "An AI prepares the build but leaves the reviewer without demo access, so the main feature cannot be evaluated."
related: ["runtime-permission"]
sources:
  - title: "Apple App Review Guidelines"
    url: "https://developer.apple.com/app-store/review/guidelines/"
    supports: "Apple's submission guidelines, including build completeness and access for reviewers."
status: reviewed
updated: 2026-12-15
---

## Explanation
Apple's App Review checks submitted apps and updates against its guidelines. A reviewer has to be able to open the app and reach the relevant features, which may require demo access. It is like giving a building inspector the keys and directions to the rooms they need to see.

## Why it exists
The marketplace evaluates a submission from outside the developer's environment. A working local build can still be impossible to assess if the account, backend, or submission details needed to use it are missing.

## Where the name comes from
App store names the marketplace that distributes apps, and review describes its evaluation of a submission. The source does not document the history of the phrase.

## When prompting AI
Name the store and build. Ask the AI to prepare access and reproduction steps for features behind sign-in, then verify the steps from a fresh install.

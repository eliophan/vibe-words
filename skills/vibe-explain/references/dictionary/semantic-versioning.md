---
term: semantic versioning
slug: semantic-versioning
aliases: [semver, SemVer]
fields: [deploy-ops, vibe-coding, backend-database]
topics: [versioning, compatibility]
level: beginner
short_definition: A version numbering scheme that uses MAJOR.MINOR.PATCH to signal changes to a public interface.
example_prompt: "Our public API is at 2.4.1. We removed legacy_token from the POST /v1/login response. Apply semantic versioning and write a changelog entry naming the change callers need to make."
vague_phrases:
  - what version number should this be
  - is it safe to upgrade
  - what does ^1.2.3 mean
ai_mistake: An AI often bumps only the patch number for any change, even when it removes a public function, so users upgrade and their code breaks.
related: [breaking-change, api-contract]
english_example: "A minor SemVer release promises compatibility with the stable public API."
sources:
  - title: "Semantic Versioning 2.0.0"
    url: "https://semver.org/"
    supports: "MAJOR for incompatible API changes, MINOR for backward-compatible functionality, PATCH for backward-compatible fixes; specification originally authored by Tom Preston-Werner"
  - title: "Wikipedia: Software versioning"
    url: "https://en.wikipedia.org/wiki/Software_versioning"
    supports: "semantic versioning as one of the version number schemes"
status: reviewed
updated: 2026-12-15
---

## Explanation
For a stable public API, raise MAJOR for incompatible changes, MINOR for compatible new features or deprecations, and PATCH for compatible bug fixes. It works like a label on a replacement part that tells you whether it should still fit. Versions below 1.0.0 are for initial development and may change incompatibly.

## Why it exists
Everyone depends on other people's packages, and an upgrade can silently break your code. With plain version numbers, you cannot tell a tiny fix from a big rewrite.
The semver site names this problem "dependency hell". The root problem is that version numbers carried no agreed meaning. Semver gives them one, so tools and people can decide how safe an update is.

## Where the name comes from
"Semantic" means "about meaning": the number's parts carry meaning, not only order. The semver.org site says the specification was originally authored by Tom Preston-Werner, inventor of Gravatar and cofounder of GitHub.
The site opened does not give a date for the first version of the name, so none is claimed here.

## When prompting AI
Describe the change precisely ("removed a public function") and ask the AI to say which part of the number to bump and why.
Ask it to check that the version matches the contract of the public API.

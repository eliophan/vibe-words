---
term: breaking change
slug: breaking-change
aliases: [backward-incompatible change, incompatible change]
fields: [vibe-coding, backend-database, deploy-ops]
topics: [compatibility, versioning]
level: intermediate
short_definition: A change to code or an API that makes existing users or callers stop working until they update.
example_prompt: "Add username to GET /users without a breaking change in this release. Keep returning user_name, mark it deprecated, and test both fields. Plan removal for the next major release after at least six months."
vague_phrases:
  - the update broke everyone's code
  - can I rename this safely
  - will old clients still work
ai_mistake: An AI renames or removes fields, changes types or tightens validation as a cleanup, without noticing that existing clients depend on the old behavior.
related: [api-contract, semantic-versioning, refactoring]
english_example: "Removing that public parameter breaks existing callers, so our stable SemVer package needs a major release."
sources:
  - title: "Wikipedia: Backward compatibility"
    url: "https://en.wikipedia.org/wiki/Backward_compatibility"
    supports: "modifying a system so it no longer allows backward compatibility is sometimes called 'breaking' it, which usually has costs"
  - title: "Semantic Versioning 2.0.0"
    url: "https://semver.org/"
    supports: "An incompatible change to the public API requires a major version increase after 1.0.0"
status: reviewed
updated: 2026-12-15
---

## Explanation
A breaking change makes something that worked yesterday fail today for someone who did nothing.
If a shop changes its door from push to pull, regular customers who push will bump into it.

## Why it exists
Other people's code depends on yours, often in ways you cannot see. When you change what you promised, their code fails, and they pay for your decision.
The root problem is that providers and users change on different schedules. Naming breaking changes lets you spot them in review, warn users, and release them deliberately (with a new major version or a deprecation period).

## Where the name comes from
The image is plain: something that worked now *breaks*. Wikipedia describes changing a system in a way that does not allow backward compatibility as "breaking" backward compatibility, and notes it usually brings costs.
The sources I opened do not document who first used the exact phrase "breaking change".

## When prompting AI
Ask the AI to list possible breaking changes before editing, and set rules: "do not remove or rename public fields".
For needed changes, ask for a deprecation path with a deadline.

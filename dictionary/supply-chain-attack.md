---
term: Supply chain attack
slug: supply-chain-attack
aliases: [software supply chain attack, software supply chain failure]
fields: [security, deploy-ops, vibe-coding]
topics: [supply-chain, dependencies]
level: intermediate
short_definition: An attack on the tools, packages or services you build with, so the harm reaches your product through something you trusted.
example_prompt: "Check for supply chain attack risk. Review package.json and the lockfile for supply chain risk: list every dependency added in the last 30 days, check each exists on npm with real maintainers, pin exact versions, commit the lockfile, and use npm ci in CI. Do not install anything new without telling me the name first."
vague_phrases:
  - a package I installed was hacked
  - can I trust this npm library
  - someone changed a dependency
ai_mistake: An AI installs a package it half-remembers, with a loose version range, and does not mention that the package is new, rarely used or just a lookalike name.
related: [dependency, dependency-vulnerability, hallucinated-dependency, subresource-integrity, package-manager, npm]
confused_with:
  - slug: dependency-vulnerability
    difference: A dependency vulnerability is an accidental bug in a package; a supply chain attack can also be deliberate, such as a malicious package, a hijacked account or a poisoned build tool.
english_example: "The incident was a supply chain attack: a trusted package published a new version that stole environment variables."
sources:
  - title: "MDN Web Docs: Supply chain attacks"
    url: "https://developer.mozilla.org/en-US/docs/Web/Security/Attacks/Supply_chain_attacks"
    supports: "a software supply chain is all the software and tools used to create and maintain a product; the attacker targets part of it to compromise the product; third-party libraries can harm deliberately or accidentally; editors, plugins, version control and build tools are also part of it"
  - title: "OWASP Top 10:2025, A03 Software Supply Chain Failures"
    url: "https://top10.owasp.org/2025/A03_2025-Software_Supply_Chain_Failures/"
    supports: "category appeared in 2013 as 'Using Components with Known Vulnerabilities' and has grown to cover all supply chain failures; ranked first in the community survey"
  - title: "MDN Web Docs: Operational security"
    url: "https://developer.mozilla.org/en-US/docs/Web/Security/Defenses/Operational_security"
    supports: "defenses against supply chain attacks are about securing the development process, including development environment, dependency management and monitoring"
status: reviewed
updated: 2026-12-16
---

## Explanation
A restaurant can have a clean kitchen and still make people sick if a supplier sends bad ingredients. Your app is the restaurant. Packages, tools and services are the suppliers.
In a supply chain attack, the attacker does not go after you. They go after something you depend on.

## Why it exists
Modern apps are mostly other people's code. MDN says you have to trust third-party dependencies as much as your own code, and the same applies to editors, plugins, build tools and version control.
Each added piece is one more place for a mistake or a hostile change to enter, and installing it often takes one command.

## Where the name comes from
A "supply chain" is the series of steps and suppliers that produce something. For software, MDN defines it as all the software and tools used to create and maintain a product. OWASP's 2025 page traces its category back to a 2013 entry about components with known vulnerabilities, which was widened to the full supply chain.

## When prompting AI
Ask the AI to say the name of any new package before installing, explain why it is needed, and check it is real and maintained. Ask for pinned versions, a committed lockfile and a clean install in CI.
For AI-suggested packages, see the entry on hallucinated dependencies.

---
term: Security misconfiguration
slug: security-misconfiguration
aliases: [insecure defaults, misconfiguration]
fields: [security, deploy-ops, backend-database]
topics: [configuration, owasp]
level: beginner
short_definition: A weakness caused by a system, app or cloud service being set up unsafely, such as default passwords, debug mode on, or open permissions.
example_prompt: "Review our production config for security misconfiguration: debug mode off, no default accounts, no sample pages, stack traces hidden from users, the storage bucket private, and only the ports we need open. Give me a checklist with pass or fail for each."
vague_phrases:
  - I left the default settings on
  - is my server config safe
  - the bucket is public by mistake
ai_mistake: An AI copies a dev config into production, leaving debug on, CORS open, a public bucket and default credentials, because those settings made the demo work.
related: [owasp-top-10, least-privilege, environment-variable, production, information-disclosure]
confused_with: []
english_example: "The leak came from security misconfiguration: a storage bucket left public after testing."
sources:
  - title: "OWASP Top 10:2025, A02 Security Misconfiguration"
    url: "https://top10.owasp.org/2025/A02_2025-Security_Misconfiguration/"
    supports: "second in the 2025 list; 100% of tested applications had some form; a system, application or cloud service set up incorrectly from a security perspective; examples: missing hardening, improper cloud permissions, unnecessary features enabled, default accounts and passwords unchanged, error handling that reveals stack traces"
status: draft
updated: 2026-12-16
---

## Explanation
A new house arrives with a key under the mat so the builders can get in. If you never remove it, the problem is not a broken lock. It is a setting you did not change.
Security misconfiguration is the same, for apps and servers: the software is fine and its settings are unsafe.

## Why it exists
Software ships with defaults that make it easy to start: debug on, sample accounts, open permissions. Teams change settings quickly under deadline and nobody checks the final result.
OWASP says all tested applications had some form of misconfiguration, and the category moved up in the 2025 list as software has become more configurable. Cloud services add many more switches.

## Where the name comes from
The name says that the configuration is wrong in a way that matters for security. OWASP uses "Security Misconfiguration" as a Top 10 category title. The page does not say who first used the phrase.

## When prompting AI
Ask for a production checklist separate from the dev setup. List debug mode, default accounts, error output, permissions, open ports, and storage access.
Ask the AI to compare the dev and production settings and say which differences are intended.

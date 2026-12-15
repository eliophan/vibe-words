---
term: least privilege
slug: least-privilege
aliases: [principle of least privilege, PoLP]
fields: [security, deploy-ops, backend-database, ai-agents]
topics: [access-control]
level: beginner
short_definition: Give each user, program or agent only the access it needs for its job, and nothing more.
example_prompt: "Apply least privilege: create a database role for the reports service that can only SELECT from the orders and customers tables, and give the deploy token write access to one S3 bucket only."
vague_phrases:
  - just make it an admin so it works
  - give it full access for now
  - the key can do everything
ai_mistake: When a permission error blocks it, an AI often fixes the problem by granting admin rights or a wildcard like "*", which turns a small bug into a large breach later.
related: [prompt-injection]
english_example: "The cron job runs with least privilege, so a bug in it cannot delete the customer table."
sources:
  - title: "Wikipedia: Principle of least privilege"
    url: "https://en.wikipedia.org/wiki/Principle_of_least_privilege"
    supports: "definition, Saltzer's 1974 formulation, and a citation to Saltzer and Schroeder's 1975 paper"
  - title: "OWASP Cheat Sheet: Secrets Management"
    url: "https://cheatsheetseries.owasp.org/cheatsheets/Secrets_Management_Cheat_Sheet.html"
    supports: "fine-grained, scoped access policies for workloads and roles"
status: reviewed
updated: 2026-12-15
---

## Explanation
Each part of a system should be able to touch only what it needs to do its work. A report generator needs to read data, so it should not be able to delete it.
It is like giving a house guest the key to the guest room, not the master key.
This applies to people, to programs, to API keys, to database accounts and to AI agents.

## Why it exists
Every program has bugs, and every credential can leak. You cannot prevent both completely.
What you can control is how much damage happens when one of them fails.
If a program has full access, one bug or one stolen key gives an attacker everything. If it has narrow access, the same bug or key gives them very little.
Giving broad access is also the easy path: it removes errors at once. The cost shows up much later, so people pay it by accident.

## Where the name comes from
In a 1974 article in Communications of the ACM, Jerome Saltzer wrote that programs and privileged users should have the least privilege needed for the job. "Privilege" means permission to do something, and "least" means the smallest amount that works.

## When prompting AI
Name the exact actions and resources each account may use: "read-only on these two tables", "write to this one folder".
Ask the AI to explain every permission it adds and to reject wildcards.
For AI agents, list which tools the agent may call, and require approval for risky ones.

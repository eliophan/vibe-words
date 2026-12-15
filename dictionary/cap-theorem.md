---
term: CAP theorem
slug: cap-theorem
aliases: [Brewer's theorem]
fields: [backend-database, deploy-ops]
topics: [distributed-systems, databases]
level: advanced
short_definition: During a network partition, a distributed datastore cannot guarantee both a single up-to-date view of its data and a successful response to every request.
example_prompt: "Using the CAP theorem, explain whether our distributed rate-limiter should favor consistency or availability if the network link between our US and EU clusters drops."
vague_phrases:
  - you can only pick two of consistency, availability, and partition tolerance
  - trade-off between stale data and downtime when servers lose connection
  - distributed database trade-off during network split
ai_mistake: An AI often summarizes the CAP theorem as "pick any two of C, A, and P all the time", forgetting that network partitions happen in real life so the real choice is between C and A for requests affected by a partition.
related: [eventual-consistency, replication, sharding, acid]
english_example: "Under the CAP theorem, our payment ledger chooses consistency over availability during a network partition so it refuses affected writes rather than diverging."
sources:
  - title: "Wikipedia: CAP theorem"
    url: "https://en.wikipedia.org/wiki/CAP_theorem"
    supports: "definition of CAP consistency, availability, and partition tolerance; Brewer's 1999 paper with Armando Fox, 2000 PODC conjecture, and Gilbert and Lynch's 2002 proof"
status: reviewed
updated: 2026-12-15
---

## Explanation
A network partition keeps groups of nodes from talking to one another.
CAP says a store cannot guarantee both that requests behave as if they used one up-to-date copy and that every request to a working node completes successfully.
Think of two bank branches that lose their phone link. A branch can pause withdrawals, or it can keep allowing them without knowing what happened at the other branch.

## Why it exists
When data is replicated across machines connected by a network, a broken cable or router can split the cluster into groups that cannot reach each other.
If a user writes to group A while another user reads from group B, the two sides cannot coordinate until the link returns.
The theorem describes the limit so engineers can decide how each operation should behave when nodes cannot communicate.

## Where the name comes from
CAP stands for consistency, availability, and partition tolerance.
Eric Brewer presented it as a conjecture in 2000, following a 1999 paper with Armando Fox.
Seth Gilbert and Nancy Lynch published a proof in 2002.

## When prompting AI
Invoke "CAP theorem" when designing multi-region or clustered systems, and explicitly state whether affected operations should refuse requests to preserve consistency (such as payments) or keep answering with possibly stale data (such as a shopping cart or analytics counter) during a network split.

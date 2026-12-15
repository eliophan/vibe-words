---
term: "TTL"
slug: ttl
aliases: ["time to live"]
fields: [backend-database, deploy-ops, vibe-coding]
topics: [caching, networking, dns]
level: intermediate
short_definition: "A counter or timer defining how long cached data or a network packet remains valid before expiring or refreshing."
example_prompt: "Store user profile lookups in Redis with a 300-second TTL, and delete the key immediately on profile update so edits appear right away."
vague_phrases:
  - "how long cached entries stay valid before they expire"
  - "auto-expiry timer for Redis keys or DNS records"
  - "cache lifetime setting in seconds"
ai_mistake: "An AI caches permission flags or pricing rows with a 24-hour TTL and no invalidation hook, keeping stale access or wrong prices live all day."
related: [cache-invalidation, dns, cdn, prompt-caching]
sources:
  - title: "Wikipedia: Time to live"
    url: "https://en.wikipedia.org/wiki/Time_to_live"
    supports: "Mechanism (counter or timestamp) limiting the lifespan of data in networks (preventing packets from looping endlessly) and caches (discarding or revalidating stale entries after the limit expires)."
updated: 2026-12-16
---

## Explanation
TTL is the expiration limit attached to cached data, DNS records, or network packets so they automatically drop or revalidate once their clock or hop count runs out. Think of a "best-by" timestamp stamped on a carton of milk: before the date, you serve it straight from the fridge; once expired, you throw it out and fetch a fresh carton from the store. In caches and DNS, TTL is usually a duration in seconds; in IP packets, it is a hop counter that stops routing loops from circling forever.

## Why it exists
Caching saves database queries and speeds up responses, yet copied data drifts away from the source of truth the moment an edit happens. Keeping copies forever leaves users seeing outdated prices or old permissions, while checking the origin every single time defeats the cache. Setting an explicit expiration window gives a predictable ceiling on staleness alongside fast cache hits.

## Where the name comes from
TTL is the initialism for "time to live"—how long a copy or packet is allowed to stay alive before it must expire or be rechecked.

## When prompting AI
Always state exact units (seconds vs milliseconds) and pick a TTL value matched to how quickly data changes, such as 60 seconds during DNS cutovers or 5–15 minutes for cached API responses. Ask whether edits should also actively delete cached keys rather than waiting for the timer.

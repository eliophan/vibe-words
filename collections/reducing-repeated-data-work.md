---
title: "Reducing repeated data work"
slug: reducing-repeated-data-work
summary: "Keep data requests small, reuse connections and results, and control when copies can be served."
level: intermediate
terms: ["pagination", "n-plus-one-query", "connection-pooling", "caching", "cache-invalidation", "cdn"]
status: reviewed
updated: 2026-12-15
---

Start by controlling how much data a request asks for, then check how many queries it runs. Connection pooling reduces setup work on the queries you still need. Caching avoids some queries entirely, invalidation keeps stored copies usable, and a CDN applies reuse closer to users.

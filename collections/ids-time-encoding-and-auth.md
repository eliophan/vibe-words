---
title: Identifiers, time, encoding, and access control
slug: ids-time-encoding-and-auth
summary: Everyday data formats and security boundaries for IDs, timestamps, text encoding, login, and edge routing.
level: intermediate
terms: [uuid, unix-timestamp, iso-8601, utf-8, base64, rbac, sso, refresh-token, pii, reverse-proxy]
updated: 2026-12-16
---

A surprising number of subtle production bugs come from formatting mismatches—seconds vs milliseconds, garbled Unicode text, wrong date strings—or fuzzy boundaries around identity and permissions.

Begin with foundational data representations—UUIDs, Unix timestamps vs ISO 8601, UTF-8, and Base64—so IDs, clocks, text, and binary strings survive every hop cleanly. Then walk through the security and infrastructure terms that protect user accounts and origin servers: RBAC, SSO, refresh tokens, PII, and reverse proxies.

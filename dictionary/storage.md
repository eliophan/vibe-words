---
term: storage
slug: storage
aliases: [data storage]
fields: [backend-database, frontend-ui, deploy-ops, vibe-coding]
topics: [storage, persistence, architecture]
level: beginner
short_definition: Any persistent place where an app saves data or files so they remain available later, such as local browser stores, object buckets, or databases.
example_prompt: "Store uploaded user avatars in S3 object storage instead of the local server disk, and save only the object key in the Postgres database."
vague_phrases:
  - where the app saves files or user data
  - keeping data around after the page refreshes
  - saving uploads in the cloud or browser
ai_mistake: An AI often writes uploaded files to the container's local disk, which gets wiped on every deploy or fails when more than one server instance runs.
related: [database, on-device-storage, caching, state]
english_example: "Browser localStorage is fine for a theme preference, but never use it as storage for sensitive tokens."
sources:
  - title: "Wikipedia: Computer data storage"
    url: "https://en.wikipedia.org/wiki/Computer_data_storage"
    supports: "defines computer data storage as technology and media used to retain digital data"
  - title: "MDN: Web Storage API"
    url: "https://developer.mozilla.org/en-US/docs/Web/API/Web_Storage_API"
    supports: "explains browser-side key-value storage mechanisms (localStorage and sessionStorage)"
status: reviewed
updated: 2026-12-15
---

## Explanation
Storage is anywhere an application saves data so it survives a page reload, app close, or server restart—from browser `localStorage` for small preferences to cloud object buckets (like S3) for images and databases for structured records. Think of closets, filing cabinets, and off-site warehouses: you pick the right place based on how big the item is and who needs access.

## Why it exists
Working memory (RAM) disappears when a browser tab closes or a server restarts. Different kinds of data have different needs—tiny UI settings, huge video files, or searchable user tables—so apps pair each kind with the storage layer built for it.

## Where the name comes from
"Storage" is the everyday English word for keeping things in a safe place for later use. Computing adopted it directly for retaining digital data; the cited sources do not trace a single coiner.

## When prompting AI
Name the exact storage layer you want (browser `localStorage`, SQL database, Redis, or S3-compatible object storage) and state the retention, size limit, and privacy rules so the AI does not default to ephemeral local files.

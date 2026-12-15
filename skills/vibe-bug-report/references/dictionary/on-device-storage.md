---
term: "on-device storage"
slug: on-device-storage
fields: ["frontend-ui", "backend-database"]
topics: ["mobile", "persistence"]
level: beginner
short_definition: "Saving app data on the user's device so it can be read again according to the storage type's lifetime."
example_prompt: "Use on-device storage for unsent notes in an app-private database. Verify a saved draft survives force-closing and reopening the app in airplane mode."
vague_phrases:
  - "keep this after I close the app"
  - "save these drafts on the phone"
  - "it doesn't persist after reload"
ai_mistake: "An AI puts drafts in component state or a cache directory, so process termination or cache cleanup can remove the user's work."
related: ["offline-first"]
sources:
  - title: "Android data and file storage overview"
    url: "https://developer.android.com/training/data-storage"
    supports: "On-device files, preferences, databases, and the lifetimes of different storage options."
status: reviewed
updated: 2026-12-15
---

## Explanation
An app can store data in files, a database, or a preferences store on the device. Those stores serve different needs, such as a list of drafts or a single display setting. It is like keeping a notebook in your bag so you can reach it whenever you need it.

## Why it exists
Memory used by an app can disappear when the operating system stops its process. The network may also be unavailable when the app opens. Data that needs to survive a restart has to be written somewhere with the right lifetime.

## Where the name comes from
On-device describes where the data resides, and storage describes keeping it for later use. The source does not document the history of the phrase.

## When prompting AI
Specify the data, when to save it, and which events it must survive. Say whether it belongs in app-private storage, shared files, or a cache that the app can recreate.

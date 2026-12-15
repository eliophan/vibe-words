---
term: "runtime permission"
slug: runtime-permission
fields: ["security", "frontend-ui"]
topics: ["mobile", "permissions"]
level: beginner
short_definition: "An operating-system grant requested while an app is running so it can use a protected capability or access protected data."
example_prompt: "Request Android camera runtime permission when the user taps Scan in ScannerScreen. If they deny it, keep the manual code field usable and explain how to re-enable scanning in settings."
vague_phrases: ["ask before using the camera", "keep scanning usable if they say no"]
ai_mistake: "An AI adds a manifest declaration and opens the camera directly, so Scan fails when the user has yet to grant access."
related: ["app-lifecycle", "push-notification"]
sources:
  - title: "Android documentation on requesting runtime permissions"
    url: "https://developer.android.com/training/permissions/requesting?hl=en"
    supports: "In-context permission requests, checking grants, and handling denials."
status: reviewed
updated: 2026-12-15
---

## Explanation
Android requires a runtime request for certain protected capabilities. The app checks the grant before using the capability and can offer another way to finish the task if the request is denied. It is like asking to borrow a key when you reach a locked door.

## Why it exists
The developer can declare that a feature needs access, and the user decides whether to allow it. The app has to account for that decision when the feature runs.

## Where the name comes from
Runtime is the time when the app is running, and permission is the grant that allows the protected action. The source does not document the history of the phrase.

## When prompting AI
Name the platform, capability, and user action that triggers the request. Give expected behavior for granted, denied, and later-revoked access.

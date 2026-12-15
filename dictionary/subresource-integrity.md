---
term: Subresource Integrity
slug: subresource-integrity
aliases: [SRI, integrity attribute]
fields: [security, frontend-ui]
topics: [supply-chain, browser-security]
level: intermediate
short_definition: A browser check that compares a CDN script or stylesheet with a hash you wrote down and refuses it if it changed.
example_prompt: "Add Subresource Integrity. For every <script> and <link rel=stylesheet> in index.html that loads from a CDN, add an integrity attribute with a sha384 hash and crossorigin=anonymous. Pin the exact library version in the URL."
vague_phrases:
  - make sure the CDN script has not been changed
  - load a library from a CDN safely
  - add the integrity hash to the script tag
ai_mistake: An AI adds a script tag pointing to a 'latest' URL on a CDN with no integrity hash, so a changed or hijacked file runs on every visitor's page.
related: [supply-chain-attack, security-headers, content-security-policy, xss]
confused_with: []
english_example: "The script tag has an integrity hash, so the browser blocks the file if the CDN serves a changed copy."
sources:
  - title: "MDN Web Docs: Subresource Integrity"
    url: "https://developer.mozilla.org/en-US/docs/Web/Security/Defenses/Subresource_Integrity"
    supports: "lets browsers verify that fetched resources, for example from a CDN, are delivered without unexpected manipulation, by providing a cryptographic hash the resource must match; third-party hosting risk is described as a supply chain attack"
  - title: "MDN Web Docs: Subresource Integrity implementation"
    url: "https://developer.mozilla.org/en-US/docs/Web/Security/Practical_implementation_guides/SRI"
    supports: "examples of script tags with integrity (sha384) and crossorigin=anonymous attributes; how to generate a hash with openssl"
status: reviewed
updated: 2026-12-16
---

## Explanation
You order a sealed package. You record the seal's number when you place the order. When it arrives, you only open it if the number matches.
SRI does this for files. You put the file's hash in the `integrity` attribute. The browser fetches the file, computes the hash, and runs it only if both match.

## Why it exists
Loading a script from another host means trusting that host forever. If an attacker takes control of it, they can change the file and every site that loads it runs the new code.
MDN names this a supply chain attack. SRI turns "trust the host" into "trust this exact file".

## Where the name comes from
A "subresource" is a file a page loads in addition to the page itself, such as a script or stylesheet. "Integrity" means the file is unchanged. The MDN pages use the name; they do not say who proposed it.

## When prompting AI
Ask for exact version URLs, never "latest", plus the `integrity` and `crossorigin` attributes. Remind the AI that a hash must be regenerated when you change the version.
Better still, ask whether you can host the file yourself.

---
term: Hallucinated dependency
slug: hallucinated-dependency
aliases: [package hallucination, AI-assisted typosquatting]
fields: [security, vibe-coding, ai-agents]
topics: [supply-chain, dependencies, ai-coding-risk]
level: intermediate
short_definition: A package name an AI invents that an attacker can register with malicious code, so whoever installs it runs that code.
example_prompt: "Guard against any hallucinated dependency. Before running npm install for any package you suggested, confirm it exists on the npm registry. For each one, show its weekly downloads, creation date and maintainer, and prefer packages I already use. Flag anything created in the last 30 days."
vague_phrases:
  - the AI told me to install a package I never heard of
  - npm install fails because the package does not exist
  - is this package real
ai_mistake: An AI confidently names a package that sounds right, or one a letter away from a real package, and the user runs the install command without checking.
related: [supply-chain-attack, hallucination, dependency, npm, package-manager, tool-approval]
confused_with:
  - slug: hallucination
    difference: Hallucination is any made-up output from a model; a hallucinated dependency is a made-up package name that becomes a security risk when someone registers it and users install it.
english_example: "The AI suggested a library that did not exist, and the attacker had already published a malicious one under that name."
sources:
  - title: "OWASP Cheat Sheet Series: Secure Coding with AI"
    url: "https://cheatsheetseries.owasp.org/cheatsheets/Secure_Coding_with_AI_Cheat_Sheet.html"
    supports: "section 'Hallucinated Dependencies': AI assistants frequently suggest packages that do not exist; attackers monitor these names and register malicious packages (AI-assisted typosquatting); verify every suggested package, check download count, maintainer history and creation date; do not blindly run npm install, pip install or go get"
status: draft
updated: 2026-12-16
---

## Explanation
You ask a friend for a good plumber's number. They invent a name that sounds right. A scammer who guessed this answers the phone at that number.
An AI that names a package that does not exist has done the first part. A package registry that lets anyone publish does the second.

## Why it exists
A language model predicts likely text. A package name that fits the pattern can seem right even when no such package exists.
The OWASP cheat sheet explains the risk: attackers watch for names that AI assistants hallucinate and register packages with those names, so the install command succeeds and runs the attacker's code. It also says AI often suggests names close to real packages but slightly different.

## Where the name comes from
"Hallucinated" is the common word for a model inventing something false, and a "dependency" is a package your project needs. The OWASP page labels the attack "AI-assisted typosquatting", and typosquatting means registering a name close to a real one. It does not say who first named this risk.

## When prompting AI
Ask the AI to list new packages with a one-line reason and to confirm each exists before any install command.
Check the package page yourself: downloads, age, maintainer and linked repository. OWASP suggests being suspicious of very new packages with very few downloads.

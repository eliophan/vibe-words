---
term: "code signing"
slug: code-signing
aliases: ["app signing", "binary signing"]
fields: [security, deploy-ops]
topics: [mobile, releases, integrity]
level: intermediate
short_definition: "Attaching a cryptographic digital signature and certificate to executable software so operating systems can verify its publisher and integrity."
example_prompt: "Configure code signing in the CI workflow for iOS and Android release builds using the signing certificate from CI secrets, and fail the job if the signed artifact fails verification."
vague_phrases:
  - "macOS says the app is from an unidentified developer and refuses to open it"
  - "Android won't install the release APK because it has no certificate"
  - "prove the app binary wasn't modified after build"
ai_mistake: "An AI commits keystore passwords or private certificates into the repository or ships an unsigned debug build that the OS or app store rejects."
related: [app-packaging, app-store-review, supply-chain-attack]
sources:
  - title: "Apple Code Signing Guide — About Code Signing"
    url: "https://developer.apple.com/library/archive/documentation/Security/Conceptual/CodeSigningGuide/Introduction/Introduction.html"
    supports: "Code signing certifies that an app was created by the developer and lets the operating system detect any accidental or malicious modification after signing."
  - title: "Android Developers — Sign your app"
    url: "https://developer.android.com/studio/publish/app-signing?hl=en"
    supports: "Android requires every APK to be digitally signed with a certificate before installation or update, and app bundles to be signed with an upload key."
updated: 2026-12-16
---

## Explanation
Code signing applies a cryptographic signature tied to a developer certificate to an application's compiled binaries and resources before distribution. When a user installs or launches the software, the operating system checks that signature to confirm who built it and that no bytes have changed since it was signed. Think of a wax seal stamped with a unique crest on an envelope: the recipient can see who sent it and immediately tell if someone broke the seal in transit.

## Why it exists
Software travels across app stores, CDNs, and user networks where files can be corrupted or replaced by an attacker. Without a verifiable cryptographic seal, an operating system cannot distinguish a genuine update from tampered code pretending to be the same app, nor can it safely enforce permissions and upgrade continuity across releases.

## Where the name comes from
Code refers to the compiled program files, and signing borrows from signing a document to attest authorship and seal its contents against alteration.

## When prompting AI
Name the target platform (macOS, iOS, Android, or Windows), keep private keys and keystore passphrases in CI secrets rather than source control, and ask the AI to verify the signed output with the platform's check command before uploading.

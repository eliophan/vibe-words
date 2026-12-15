---
term: encryption
slug: encryption
aliases: [encrypt]
fields: [security, backend-database, deploy-ops]
topics: [cryptography, confidentiality]
level: beginner
short_definition: Turning readable data into unreadable data using a key, so only someone with the right key can turn it back.
example_prompt: "Encrypt documents.ssn at rest with a maintained AES-256-GCM implementation and a key from the secrets manager. Use a unique nonce for every encryption under the same key and verify the authentication tag before returning plaintext. Test round-trip decryption and rejection of altered ciphertext."
vague_phrases:
  - make the data unreadable
  - lock the file with a key
  - protect the customer data
ai_mistake: An AI often writes its own scheme, such as base64 or XOR with a fixed key, and calls it encryption. These are encoding tricks that anyone can undo.
related: [hashing-and-salting, https, secrets-out-of-code]
confused_with:
  - slug: hashing-and-salting
    difference: Encryption is reversible with the key and is for data you must read again; hashing is one-way and is for checking values such as passwords.
english_example: "The backups are encrypted, so a stolen disk does not leak customer data."
sources:
  - title: "Wikipedia: Encryption"
    url: "https://en.wikipedia.org/wiki/Encryption"
    supports: "definition; plaintext, ciphertext and key; symmetric and public-key schemes; denies content but does not prevent interference"
  - title: "OWASP Cheat Sheet: Password Storage"
    url: "https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html"
    supports: "encryption is two-way, so it is suited to data that must be shown again, not to passwords"
  - title: "OWASP Cheat Sheet: Cryptographic Storage"
    url: "https://cheatsheetseries.owasp.org/cheatsheets/Cryptographic_Storage_Cheat_Sheet.html"
    supports: "authenticated encryption modes such as GCM are preferred; IV uniqueness across instances sharing a key"
status: reviewed
updated: 2026-12-15
---

## Explanation
Encryption scrambles data with a key. The readable original is called plaintext, and the scrambled result is ciphertext.
Someone who has the right key can unscramble it. Everyone else sees noise.
It is like a locked box: the box can be carried anywhere, and only the holder of the key can open it.

## Why it exists
Data is often stored or sent in places you do not fully control: disks that can be stolen, backups, networks and cloud services.
You cannot always stop someone from getting the bytes, so you make the bytes useless without the key.
Encryption protects the content from being read. Authenticated encryption also detects changes, though someone with access to the storage can still delete the data.
The strength then moves to the key. If the key is stored next to the data, or is guessable, the lock does nothing. This is why key handling matters as much as the algorithm.

## Where the name comes from
Wikipedia describes encryption as the process of transforming information so that, ideally, only authorized parties can decode it.
The sources I opened do not explain the history of the word itself, so its origin is not documented here. Plainly, to "encrypt" is to put information into a coded form, and the result is a "cipher" text.

## When prompting AI
Say which kind you need: at rest (stored data), in transit (network, see HTTPS) or end to end.
Name the algorithm from a standard library, say where the key lives, and say how it is rotated.
Tell the AI not to invent its own scheme. For passwords, say "hash" instead.

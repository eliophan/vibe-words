---
term: hashing and salting
slug: hashing-and-salting
aliases: [salted password hashing]
fields: [security, backend-database, vibe-coding]
topics: [passwords, cryptography]
level: intermediate
short_definition: Using a slow hash and a fresh random value for each password hash, making stolen records harder to use for guessing passwords.
example_prompt: "Use hashing and salting for password storage. Use a maintained Argon2id library that creates a fresh salt each time a password is stored. Save the encoded result with its salt and settings, and use the library's verify function at login."
vague_phrases:
  - store the password safely
  - encrypt the passwords in the database
  - make passwords unreadable
ai_mistake: An AI often hashes passwords with a fast function such as SHA-256 or MD5 without a salt, or "encrypts" them with a key, both of which are weak when the database is stolen.
related: [encryption, authentication]
confused_with:
  - slug: encryption
    difference: Hashing is one-way and cannot be reversed to get the original; encryption is two-way and a key turns the result back into the original.
english_example: "We never store passwords. We store a salted hash and let the library check the login attempt against it."
sources:
  - title: "OWASP Cheat Sheet: Password Storage"
    url: "https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html"
    supports: "hash passwords rather than encrypt them; salt benefits; Argon2id first, then scrypt; bcrypt for legacy systems; why fast hashes are weak"
  - title: "Wikipedia: Salt (cryptography)"
    url: "https://en.wikipedia.org/wiki/Salt_(cryptography)"
    supports: "definition, resistance to precomputed tables, and early Unix's two-character salts; the page does not explain the word's origin"
  - title: "Wikipedia: Hash function"
    url: "https://en.wikipedia.org/wiki/Hash_function"
    supports: "definition; everyday meaning of hash as chop up or make a mess; Luhn memo of 1953; word in print in the late 1960s"
status: reviewed
updated: 2026-12-15
---

## Explanation
A password hashing function turns a password and a random value called a salt into a stored result. Someone who steals the result can still try passwords and check for a match.
At login, the library uses the saved salt and settings to check the password.
The salt is like a different seasoning in each batch. Two people with the same password get different stored results.

## Why it exists
Databases get stolen. Plain-text storage hands a thief all the stored passwords, and some may also work on other sites because people reuse them.
A plain hash helps, but attackers can hash millions of common passwords in advance and compare. Identical passwords also give identical hashes, which shows who shares one.
A unique salt makes a shared lookup table impractical, so guesses must be checked against each salt.
OWASP recommends a slow, tunable password hash to make every guess cost more. Fast hashes such as MD5 or SHA-256 let attackers make huge numbers of guesses quickly.

## Where the name comes from
Hash: the everyday meaning of "hash" is to chop up or make a mess of something, which fits a function that scrambles its input.
Wikipedia says Knuth found that Hans Peter Luhn of IBM seems to have first used the idea, in a memo of January 1953, and that the word itself appeared in print in the late 1960s.
Salt: the cited sources define a salt and describe early Unix salts. The reason for the name is undocumented in these sources.

## When prompting AI
Ask for Argon2id, or scrypt if Argon2id is unavailable. Ask the library to generate a fresh salt for each password hash.
Say "hash, do not encrypt", and ask for a maintained library, not hand-written code.
Do not ask for "SHA-256 of the password" as a final answer.

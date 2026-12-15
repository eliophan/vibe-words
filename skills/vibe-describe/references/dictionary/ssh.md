---
term: "SSH"
slug: ssh
aliases: ["Secure Shell", "SSH key"]
fields: [deploy-ops, security]
topics: [networking, transport-security]
level: intermediate
short_definition: "A cryptographic network protocol for logging into remote machines and transferring data securely over an untrusted network."
example_prompt: "Use SSH with key-based authentication to check the logs on the staging server, without disabling host key checking."
vague_phrases:
  - "log into a remote Linux server securely from my terminal"
  - "the key pair you add to GitHub so git push does not ask for a password"
  - "encrypted terminal connection to another computer"
ai_mistake: "An AI passes StrictHostKeyChecking=no to silence an SSH warning, opening the connection to impersonation attacks."
related: [https, tls, terminal, git-remote]
sources:
  - title: "Wikipedia: Secure Shell"
    url: "https://en.wikipedia.org/wiki/Secure_Shell"
    supports: "Cryptographic network protocol for secure remote login and command-line execution over unsecured networks, replacing plaintext Telnet and rsh."
updated: 2026-12-16
---

## Explanation
SSH (Secure Shell) creates an encrypted terminal session between your machine and a remote computer—such as a cloud VM or Git host—usually verified with a public/private SSH key pair instead of typing passwords across the wire. Think of an armored courier tunnel connecting your desk directly to a locked server room: outsiders watching the network cannot read commands or steal credentials. Git hosts like GitHub also use SSH keys to authenticate `git pull` and `git push`.

## Why it exists
Older remote-login protocols such as Telnet sent usernames, passwords, and commands in plain readable text over the network, letting anyone on the same link hijack sessions. SSH encrypts traffic and verifies both the server's host identity and your key.

## Where the name comes from
"SSH" stands for "Secure Shell," named as a safe replacement for earlier unencrypted Unix remote shells (`rsh`).

## When prompting AI
Never let scripts store private SSH keys inside a repo or disable host-key verification; keep keys in `~/.ssh/` or a secret manager and verify the server fingerprint.

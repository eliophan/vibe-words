---
term: Command injection
slug: command-injection
aliases: [OS command injection, shell injection]
fields: [security, backend-database]
topics: [injection, input-handling]
level: intermediate
short_definition: A flaw where user input gets added to a command run by the operating system, so the user can run extra commands.
example_prompt: "Remove command injection from the PDF export: do not build a shell string with the file name. Call the converter with child_process.execFile and an argument array, validate the name against ^[a-z0-9-]+$, and add a test with the value 'a; touch /tmp/pwned'."
vague_phrases:
  - run a shell command with the user's input
  - user can run commands on my server
  - exec with a filename from the form
ai_mistake: An AI builds a command with string concatenation or a template literal and passes it to `exec`, so characters like `;` or `&` start a second command.
related: [sql-injection, never-trust-client-input, validate-at-the-boundary, sanitization, path-traversal]
confused_with: []
english_example: "Concatenating the file name into the ffmpeg command led to a command injection bug."
sources:
  - title: "OWASP Cheat Sheet Series: OS Command Injection Defense"
    url: "https://cheatsheetseries.owasp.org/cheatsheets/OS_Command_Injection_Defense_Cheat_Sheet.html"
    supports: "command injection occurs when software builds a system command from externally influenced input without neutralizing special elements; example where a calc & echo value runs two commands; the page has Primary Defenses and Additional Defenses sections"
status: draft
updated: 2026-12-16
---

## Explanation
You tell an assistant: "Print the file called ___". If someone fills the blank with "report.txt and then delete everything", a careless assistant does both.
Command injection is this mistake in code. The program treats user text as part of a command, not only as the name of a file.

## Why it exists
A shell reads one string and splits it by its own rules, where characters like `&` and `;` mean "next command". When code glues user text into that string, the text can change what the command means.
OWASP's example shows a harmless `calc` becoming `calc & echo "test"`, which runs both. The fix is to keep the command and its data apart.

## Where the name comes from
The attacker "injects" extra command text into a command the program was building. "Injection" is the group name used by OWASP for flaws where input changes the structure of an instruction; the page does not name who first used it for commands.

## Example
```ts
// Wrong: the shell parses the whole string.
exec(`convert ${name} out.png`);

// Better: no shell, arguments kept separate.
execFile("convert", [name, "out.png"]);
```

## When prompting AI
Say "no shell string": ask for an API that takes the program and an argument list. Also ask to validate the value against a strict pattern.
Better still, ask whether a library can do the job without launching a program at all.

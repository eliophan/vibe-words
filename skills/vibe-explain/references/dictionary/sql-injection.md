---
term: SQL injection
slug: sql-injection
aliases: [SQLi]
fields: [security, backend-database]
topics: [injection, input-handling]
level: beginner
short_definition: An attack where a database interprets untrusted data as part of an SQL command, changing what the developer intended it to do.
example_prompt: "Review db/users.ts for SQL injection. Bind every user value as a query parameter and use fixed allowed choices for SQL identifiers. Test that searching for the literal username O'Reilly returns just that account."
vague_phrases:
  - escape the quotes in the input
  - clean the search box text
  - build the query from the form values
ai_mistake: An AI often builds queries by joining strings with template literals, or "fixes" it by escaping a few characters, instead of using parameterized queries.
related: [prompt-injection, validate-at-the-boundary, least-privilege, sanitization]
english_example: "The search page built its query with string concatenation, which is a textbook SQL injection."
sources:
  - title: "Wikipedia: SQL injection"
    url: "https://en.wikipedia.org/wiki/SQL_injection"
    supports: "definition as a code injection technique; discussion in the late 1990s including a 1998 Phrack article; parameterized statements as the core defence; escaping called frail"
  - title: "OWASP Cheat Sheet: SQL Injection Prevention"
    url: "https://cheatsheetseries.owasp.org/cheatsheets/SQL_Injection_Prevention_Cheat_Sheet.html"
    supports: "prepared statements with parameters as the primary defence"
status: reviewed
updated: 2026-12-15
---

## Explanation
A program often builds a database query by joining text: a fixed part plus what the user typed.
A query built this way can treat part of a name as an instruction instead of looking it up as text.
The textbook picture is a login query where a typed value such as `' OR '1'='1` changes the meaning of the condition so it is always true.
It is like a form letter where a stranger fills in a blank and writes a new instruction instead of a name.

## Why it exists
The root cause is mixing code and data in one string. SQL is a language, and building a command by string concatenation lets data become part of the command.
Attackers can then read, change or delete data, and sometimes more, using the permissions of the database account.
Bind values as parameters so the database treats them as data. For SQL names that cannot be bound, such as a sort column, pick from a fixed set of allowed names.
Parameterized queries (also called prepared statements) send the command and the values separately.
Escaping characters is a weaker defence. OWASP, as quoted in the Wikipedia article, calls it frail compared to other defenses.
Least privilege on the database account and allowlist validation reduce the damage further.

## Where the name comes from
It is "injection" because attacker-controlled text is injected into a command that the developer wrote. Wikipedia describes it as a code injection technique.
Wikipedia points to a 1998 Phrack article by Jeff Forristal, writing as rain.forest.puppy, as an example of early public discussion.
The article does not say that this piece coined the name, so the origin of the exact phrase is not documented in my sources.

## Example
```ts
// Vulnerable: user text becomes part of the SQL command
db.query(`SELECT * FROM users WHERE name = '${name}'`);

// Safe: the command and the value travel separately
db.query("SELECT * FROM users WHERE name = $1", [name]);
```

## When prompting AI
Say "parameterized queries" and "no string concatenation in SQL", and name the files or functions to check.
Ask for a test with a hostile value, and ask that the database user have only the permissions it needs.
Do not accept "escape the quotes" as the fix.

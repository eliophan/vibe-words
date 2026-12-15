---
term: Parameterized query
slug: parameterized-query
aliases: [prepared statement, query parameterization, bind variables]
fields: [security, backend-database]
topics: [injection, sql]
level: beginner
short_definition: A database query written with placeholders, where the values are sent separately so they can never change the SQL itself.
example_prompt: "Use a parameterized query for every database call. Rewrite every database call in src/db/users.ts to use parameterized queries with placeholders ($1, $2) and a values array. No string concatenation or template literals in any SQL. Add a test with the email value x' OR '1'='1."
vague_phrases:
  - safe way to put user input in SQL
  - stop people breaking my database query
  - use question marks in the query
ai_mistake: An AI interpolates variables into SQL with a template literal and only 'escapes quotes', which still leaves some inputs able to change the query.
related: [sql-injection, sanitization, orm, never-trust-client-input]
confused_with:
  - slug: sanitization
    difference: Sanitization cleans a value before use; a parameterized query keeps the value out of the SQL text, which is a stronger and simpler guarantee.
english_example: "We moved to parameterized queries so user input is only ever data, never SQL."
sources:
  - title: "OWASP Cheat Sheet Series: Query Parameterization"
    url: "https://cheatsheetseries.owasp.org/cheatsheets/Query_Parameterization_Cheat_Sheet.html"
    supports: "SQL injection is best prevented with parameterized queries; includes prepared statement and stored procedure examples; parameterization must be done server-side; categorized under A05:2025 Injection"
status: reviewed
updated: 2026-12-16
---

## Explanation
A form letter says "Dear ___". The text of the letter is printed first, and your name is written into the blank later. Whatever you write in the blank can never change the letter.
A parameterized query works the same way. The SQL has blanks (`?` or `$1`), and the values travel separately.

## Why it exists
SQL injection happens because values are glued into the SQL text, so the database cannot tell your command from the user's data.
OWASP says SQL injection is best prevented by parameterized queries. The database receives the statement structure first and the values second, so a value is never read as SQL. OWASP also notes that this must be done server-side.

## Where the name comes from
The "parameters" are the placeholders that stand in for values. "Prepared statement" is the database term for a statement sent ahead of its values; the OWASP page uses it in its code examples. It does not say who coined either name.

## Example
```ts
// Wrong
db.query(`SELECT * FROM users WHERE email = '${email}'`);

// Right
db.query("SELECT * FROM users WHERE email = $1", [email]);
```

## When prompting AI
Use the exact phrase "parameterized queries, no string concatenation in SQL". Then ask for a test with a hostile value.
Remember placeholders cover values only. If a table or column name comes from the user, ask for an allowlist of names.

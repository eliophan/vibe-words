---
term: XSS
slug: xss
aliases: [cross-site scripting]
fields: [security, frontend-ui]
topics: [injection, browser-security]
level: intermediate
short_definition: An attack where a browser runs attacker-controlled code as if it came from the site a user is visiting.
example_prompt: "Audit the comment feature for XSS: render comment text with output encoding by default, remove every innerHTML use on user data, sanitize allowed HTML with DOMPurify, and add a strict Content-Security-Policy header."
vague_phrases:
  - users can put html in the comment box
  - script shows up on the page
  - make the output safe
ai_mistake: An AI may use a raw HTML feature for comments, even when the comments only need to appear as text.
related: [sanitization, validate-at-the-boundary, sql-injection]
confused_with:
  - slug: csrf
    difference: XSS runs the attacker's code inside your site; CSRF makes the user's browser send a request to your site without the code ever running there.
english_example: "The profile page showed the bio as raw HTML, so it was open to XSS."
sources:
  - title: "MDN Web Docs: Cross-site scripting (XSS)"
    url: "https://developer.mozilla.org/en-US/docs/Web/Security/Attacks/XSS"
    supports: "definition; stored and client or server-side forms; output encoding, sanitization, Trusted Types and Content Security Policy as defences"
  - title: "Wikipedia: Cross-site scripting"
    url: "https://en.wikipedia.org/wiki/Cross-site_scripting"
    supports: "term introduced by Microsoft security engineers in January 2000; original meaning; OWASP calls it a misnomer; XSS used to avoid confusion with cascading style sheets"
  - title: "Microsoft archive blog (dross): Happy 10th birthday Cross-Site Scripting! (2009-12-15)"
    url: "https://learn.microsoft.com/en-ca/archive/blogs/dross/happy-10th-birthday-cross-site-scripting"
    supports: "a small group of Microsoft security engineers settled on the name Cross Site Scripting in January 2000"
status: reviewed
updated: 2026-12-15
---

## Explanation
A web page can take data from a comment, a search box or its address. If the page gives that data to a browser feature that treats it as code, the browser can run it.
The code then runs as if it were your own code, with access to the page, its data and the user's session.
It is like a guest sticking a note on your shop window, and the note changes what the shop's own sign says.

## Why it exists
A browser can run untrusted input when a server template or client script passes it to a feature that interprets code. Browsers trust whatever code comes from a site, and they cannot tell which part the developer wrote.
MDN says every XSS attack depends on a site accepting input an attacker could craft, and including it in a page without making sure it cannot execute as JavaScript.
With that power, an attacker can read the page, change it, or send requests as the user.
The strongest fix is to treat text as text: output encoding turns characters such as `<` into harmless text. If you must allow some HTML, use a maintained sanitizer. A Content Security Policy is a backup.

## Where the name comes from
A 2009 Microsoft blog post says a group of Microsoft security engineers agreed on the name "Cross Site Scripting" in January 2000.
It was first used for a page on one site loading a target site so the attacker's script ran in the target's context. Wikipedia notes OWASP considers the name a misnomer, because the meaning widened beyond cross-site cases.
It is written "XSS" and not "CSS" to avoid confusion with cascading style sheets.

## When prompting AI
Say "output encoding by default" and name the dangerous APIs to remove (innerHTML, dangerouslySetInnerHTML, document.write).
If users may write HTML, name a sanitizer library, and ask for a strict Content-Security-Policy.
Ask for tests that save hostile text and check that it appears as plain text on the page.

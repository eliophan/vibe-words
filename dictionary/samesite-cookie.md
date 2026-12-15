---
term: SameSite cookie
slug: samesite-cookie
aliases: [SameSite attribute, SameSite=Lax]
fields: [security, backend-database, frontend-ui]
topics: [cookies, browser-security]
level: intermediate
short_definition: A cookie setting that tells the browser whether to send the cookie on requests that start from a different site.
example_prompt: "Set the session cookie to SameSite=Lax. Use SameSite=Strict for the admin area cookie. Only use SameSite=None; Secure on the cookie for the embedded widget at /embed, and explain why."
vague_phrases:
  - cookie not sent when coming from another site
  - the login cookie disappears on redirect
  - stop other sites from using my cookie
ai_mistake: An AI sets SameSite=None everywhere to make a cross-site problem go away, which sends the cookie on cross-site requests and re-opens CSRF risk.
related: [csrf, cors, httponly-cookie, session-hijacking]
confused_with:
  - slug: httponly-cookie
    difference: SameSite decides when a cookie travels with a request; HttpOnly decides whether page scripts can read it.
english_example: "The cookie was missing after the payment redirect because it was SameSite=Strict."
sources:
  - title: "web.dev: SameSite cookies explained"
    url: "https://web.dev/articles/samesite-cookies-explained"
    supports: "Strict sends the cookie only in a first-party context; Lax also allows it on top-level navigations such as following a link; None sends it in all contexts and is for widgets, embeds and cross-site sign-in"
  - title: "web.dev: \"Same-site\" and \"same-origin\""
    url: "https://web.dev/articles/same-site-same-origin"
    supports: "explains what same-site and same-origin mean and how they differ"
  - title: "MDN Web Docs: Secure cookie configuration"
    url: "https://developer.mozilla.org/en-US/docs/Web/Security/Practical_implementation_guides/Cookies"
    supports: "set SameSite to Strict or Lax to restrict sending cookies on requests from a different site; a partial defense against CSRF, clickjacking and some cross-site leaks"
status: draft
updated: 2026-12-16
---

## Explanation
A cookie has a home site. SameSite says whether the browser may attach it when a request starts from some other site, such as a link in an email or a hidden form on a stranger's page.
`Strict` means never from another site. `Lax` allows it when you click a link to the site. `None` means always.

## Why it exists
Browsers used to attach cookies to every request to a site, including ones started by other sites. That made it easy to trick a browser into acting as a logged-in user.
SameSite lets a site say which cross-site requests may carry the cookie. MDN calls it a partial defense against CSRF and some cross-site leaks, so it works alongside CSRF tokens and not instead of them.

## Where the name comes from
The attribute is named after the idea of "same site": a request that starts on the same site as the cookie. The web.dev companion article on "same-site" and "same-origin" explains how those two terms differ. The sources do not say who named the attribute.

## When prompting AI
Ask for `Lax` as the default and `Strict` for sensitive areas. Only allow `None` for a named cross-site feature, and always together with `Secure`.
If a login breaks after a redirect from another site, say so and name the redirect. Do not accept "set it to None" as the fix.

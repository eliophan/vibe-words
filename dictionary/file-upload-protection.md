---
term: File upload protection
slug: file-upload-protection
aliases: [secure file upload, safe file upload]
fields: [security, backend-database, frontend-ui]
topics: [file-handling, input-handling]
level: intermediate
short_definition: A set of checks that keep uploaded files from harming your app or users, such as type, size, name and storage rules.
example_prompt: "Add file upload protection. Secure the avatar upload at POST /api/avatar: allow only .png, .jpg and .webp, check the real file type from its bytes (not the Content-Type header), limit to 2 MB, rename to a random UUID, store outside the web root in a private bucket, and require a logged-in user."
vague_phrases:
  - let users upload a profile picture
  - add file upload to the form
  - make sure uploads are safe
ai_mistake: An AI trusts the file extension or the Content-Type header and saves the file under its original name in a public folder, so a disguised script or an oversized file gets through.
related: [never-trust-client-input, validate-at-the-boundary, path-traversal, allowlist, sandbox]
confused_with: []
english_example: "File upload protection meant renaming every image, checking its real type, and storing it outside the web root."
sources:
  - title: "OWASP Cheat Sheet Series: File Upload"
    url: "https://cheatsheetseries.owasp.org/cheatsheets/File_Upload_Cheat_Sheet.html"
    supports: "principles: list allowed extensions, validate the file type and do not trust the Content-Type header, change the filename to an application-generated one, set filename and size limits, allow only authorized users, store files on a different server or outside the webroot, scan with antivirus or sandbox"
status: reviewed
updated: 2026-12-16
---

## Explanation
A mailroom accepts parcels from strangers. A good one checks the label, weighs the box, replaces the label with its own number, and keeps it away from the main office.
Uploading a file means accepting a parcel from a stranger. The checks happen before the parcel is trusted.

## Why it exists
A file's name, type and size all come from the sender and can be false. OWASP says the Content-Type header can be spoofed and that you should validate the file type itself.
Stored carelessly, a file can run as code, overwrite another file, fill the disk or trick another user's browser. The cheat sheet's list covers each risk: a short list of allowed extensions, a generated filename, size limits, authorized users only, and a storage location away from the web root.

## Where the name comes from
The name is the plain meaning of its parts: protecting the file upload feature. "File Upload Protection" is a heading on the OWASP cheat sheet. The history of the phrase is not documented in the source.

## When prompting AI
Give the allowed types, the size limit, and where files go. Ask for a generated filename, a check of the file's real type, and access control on download.
Ask for a separate test for an oversized file and a file with a fake extension.

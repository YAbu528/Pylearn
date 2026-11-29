# PyLearn conversation history

This branch stores durable ChatGPT handover notes for the PyLearn project. It is separate from application feature branches and must not be merged into production.

## Records

- [2026-11-29 — Smart Python editor](./2026-11-29-smart-python-editor.md): detailed chronological handover, earlier indentation and multiline-paste failures, Android touch-scroll requirements, cache-busting investigation, the screenshot-confirmed missing `.sr-only` CSS root cause, exact corrective commit/blob IDs, what is verified versus pending, exact retest snippets, and external-memory operating rules.

## Update rules

1. Append a dated record or section; do not erase earlier decisions or failed attempts.
2. Include user requirements, decisions, tests with exact outcomes, branch names, preview URLs, deployment IDs, source commit SHAs, and blob SHAs.
3. Distinguish code-level checks from real-device verification.
4. Never claim production was changed unless a merge/deployment actually occurred.
5. Keep application changes on their own feature branches; this branch is for conversation continuity.

## Git identifiers for the current record

- Handover file commit: `380ac275997a921fb592e10422c2e1bc3cbc4d0f`
- Handover file blob: `5a9ad6a91a5e48d946e6129c9d54610debf5efb9`

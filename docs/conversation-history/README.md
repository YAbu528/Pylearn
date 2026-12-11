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

## Latest update — 2026-12-04

The smart Python editor record now includes the GitHub-branch-backed preview URL, preview wrapper commit/blob, TinyFish browser inspection run and its limitations, current feature-branch code SHAs, and the user's clarified external-memory expectations.

- Detailed record: [2026-11-29 — Smart Python editor](./2026-11-29-smart-python-editor.md)
- Latest detailed-record commit: 9b8d369872e57d1f5d7c994e004a75e322bc4cf6
- Latest detailed-record blob: e63d660c013c09ab64a49c0928555cd6b3b43089

The history file is append-only in practice: preserve failed attempts and chronological detail. Do not replace this with a short summary.


## Latest update — 2026-12-11

Appended the full continuation record to the existing smart Python editor handover. It records the user's strict external-memory instruction, the failed source-replacement attempt, the successful nested-control-flow correction, exact feature-branch commit/blob identifiers, five passing helper fixtures, the Firecrawl browser observations, the still-failing/unverified `else` dedent behavior, and the tests that could not be completed.

- Detailed record: [2026-11-29 — Smart Python editor](./2026-11-29-smart-python-editor.md)
- Latest detailed-record commit: `306e18a4d304eed07950caba62134c12c1e3af03`
- Latest detailed-record blob: `c41bcff95a1870602b17286d49bb0de8ef886387`

Continue appending to this same detailed record and update this index after each substantial continuation. Preserve failures and distinguish helper-level tests from live browser, runtime, and physical-device verification.


## Additional update — 2026-12-11

The detailed handover now also records the Enter-after-clause double-dedent bug, its fix, four passing mocked-editor tests, JavaScript syntax validation, and a fresh browser test confirming the nested `else` indentation now corrects on Enter. The attempted Python execution check timed out and remains unverified.

- Detailed record latest commit: `eea774ae70a96696762d79fcf80fb055f726335b`
- Detailed record latest blob: `b0cd111a111e78e6e8b412b9b344536f8d99df15`
- Feature branch fix commit: `3f9f5d51b15475a160bf919e8244d0c4de058017`
- Feature branch script blob: `a1c55aa4cb1680836a1336a64dff0bf86e4d5576`

Keep the detailed record chronological and append-only; do not collapse the test limitations into a claim that the editor is complete.


## Additional update — 2026-12-11 (flat-paste function call)

The detailed handover now records a reproducible flat-paste bug where a function call after the final return was incorrectly kept inside the function, the targeted formatter heuristic fix, its exact commit/blob, five passing formatter fixtures, helper-only Shift+Tab/Backspace/bracket checks, and the Firecrawl timeout that left real paste/runtime verification incomplete.

- Detailed record latest commit: `0d20b32dd34d921a23b8ba0550956b897890ed10`
- Detailed record latest blob: `43926022a0994909324e904607094c1ecebc8c72`
- Feature branch fix commit: `1f9b4d95961e74d62b9571d43b9b1e8ac858fcd5`
- Feature branch script blob: `b4f68974ca4915702b512f0c12fee5122126e6de`

Continue from the exact next actions in the detailed record. The flat-paste heuristic is not a full parser, and Python runtime output is still unverified.


## Additional update — 2026-12-11 (browser paste and editor key acceptance)

The detailed handover now records a successful actual paste-event test in the GitHub-hosted preview, correct formatting of the nested `greet` function, successful Python runtime output (`Hello PyLearn`), and browser key-handler checks for Enter-after-`else`, bracket continuation, Shift+Tab, and Backspace. It also preserves the initial invalid direct-value test that bypassed the paste listener and an ambiguous flat-control-flow fixture that was not treated as a formatter defect.

- Detailed record latest commit: `25df6d651c97a2017e4f8b5a2b38d0c4e781206f`
- Detailed record latest blob: `4eb42bafe1fe93263e2d34387930a7b0410d86b0`
- Feature branch remains at script blob: `b4f68974ca4915702b512f0c12fee5122126e6de`
- No feature source change, merge, or production deployment was made.

Continue appending to the detailed record. Physical Samsung A15 testing and more syntax-family regression coverage remain outstanding.


## Additional update — 2026-12-11 (expanded formatter fixture coverage)

Appended five further passing source-level fixtures: async def/async with, nested while/for/if, if/elif/else returns, comment handling, and preservation of already-indented code. No application source changed.

- Detailed record latest commit: `4c50d8387924fb6d5611a5b6e3680f2620db5806`
- Detailed record latest blob: `025de8371618d417e5e7a373a6d34cec14e791a3`
- Feature branch script blob remains: `b4f68974ca4915702b512f0c12fee5122126e6de`

Continue from the detailed record's next actions. Physical Android verification and broader syntax coverage remain open.


## Additional update — 2026-12-11 (corrected shareable preview)

The user reported that the HTMLPreview wrapper failed with a TypeError / failed-to-fetch message. Replaced that testing route with the existing READY Vercel Preview deployment for `ux/smart-python-indentation-20261129`, and created/reused a temporary share URL. The share URL was independently verified: PyLearn page rendered, editor and Run button were present, Python reached ready state, and a test program returned `Hello Preview`. The old HTMLPreview link should no longer be supplied. The Vercel share URL expires 12 Dec 2026 at 03:02:18 UTC.

- Correct preview: `https://pylearn-git-ux-smart-python-indentatio-612968-yabu528s-projects.vercel.app/?_vercel_share=GPLmzwEGLvy8O5zVp3Tzj1uEjKbofntF`
- Deployment: `dpl_JAr5uzE73eCEtAK7pFYzTYvtJdju`, READY, branch `ux/smart-python-indentation-20261129`, commit `1f9b4d95961e74d62b9571d43b9b1e8ac858fcd5`.
- Detailed record latest commit: `cc1239f86339baaaac0dd417e7fecad09dda2e68`
- Detailed record latest blob: `a0afb3592a98458e01676c53f4dda2da123d45ae`
- No feature code, production deployment, or main branch changes. User must test and explicitly approve before merge.


## 2026-12-11 — Smart Python editor merged after user approval

User explicitly approved merge. GitHub PR #49 (`ux/smart-python-indentation-20261129` → `main`) was squash-merged successfully. Merge commit and verified `main` HEAD: `0fab5c43a6d4d92235855639530ad28eb38942c0`. PR URL: https://github.com/YAbu528/Pylearn/pull/49. Vercel created a READY production deployment for that exact commit (`dpl_HF8grANg5Y6nYHoZ6hWsTCLFBSmg`). Its unique deployment URL is Vercel-protected to unauthenticated inspection; existing public domain `https://pylearn-eight-roan.vercel.app` returns HTTP 200 with PyLearn/editor markup. Full public editor runtime verification remains next. Detailed handover updated at commit `8396c7c994e0306502786310ea9d3f54f9bb0bb6`, blob `32e076a51a3062097da1157aa220143015cbee52`. Keep future bug fixes on a new branch from current `main`.


### Production editor verification completed (2026-12-11)

The public PyLearn production domain `https://pylearn-eight-roan.vercel.app` was independently opened and interacted with after merge. The production page had the editor and Run button, its deployed script contained the smart editor keyboard/paste handlers, Enter after a function header inserted four spaces, and the actual Run button executed Python successfully with output `Hello Production`. Physical Galaxy A15 keyboard/clipboard/scrolling verification remains device-dependent. Detailed record latest commit: `c74c041f4bbfeb51f7f940919f353df4d32b3528`, blob `b1dcda05adb2e070c172117a2e70072557d61be1`.

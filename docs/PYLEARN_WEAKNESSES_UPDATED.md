# Pylearn Weaknesses Updated

**Checkpoint date:** 2026-11-07  
**Repository:** `YAbu528/Pylearn`  
**Purpose:** Canonical, easy-to-find continuation handover for the PyLearn reward-integrity weakness audit and Phase 2 server-authoritative reward milestone.

> This document is the named successor checkpoint requested by the user. A new ChatGPT conversation should fetch and read this file first, then fetch the linked Phase 2 design/contract files before asking the user to repeat context.

## Current status at this checkpoint — updated 2026-11-07

- **Audit:** inspected; 14 quiz answer indexes and the three objective challenge answer rules inventoried.
- **Architecture/contract:** documented. Database/API boundary implemented in isolated Pylearn-Dev; frontend integrated on the feature branch.
- **Development database:** separate Supabase Free project `Pylearn-Dev` created and verified at $0/month; project ref `rhtfripfqwccbhcwgoxy`.
- **Implementation:** database migrations and JWT-verified Edge Function deployed to Pylearn-Dev; frontend changes committed on `feat/server-authoritative-rewards-20261107`.
- **Preview:** Vercel feature-branch deployment reached READY. Preview routes to Pylearn-Dev; GitHub Pages and stable Vercel domains remain pointed at production.
- **Tests:** SQL transaction assertions passed and rolled back; synthetic Auth bootstrap test passed; Supabase security advisor returned no lints; GitHub Actions source-check run 4 passed.
- **Still pending:** Auth redirect allowlist setup, authenticated browser tests, Android Chrome/Samsung Internet regression, and production rollout review.
- **Production:** unchanged. No production migration, Edge Function deployment, or user-data write has occurred. Do not describe the reward weakness as fixed in production.

## Repository and branch references

- Repository: https://github.com/YAbu528/Pylearn
- Live site: https://yabu528.github.io/Pylearn/
- Supabase project ref: `vzgbxoxscmlmacxciwze`
- Phase 1 recovery/audit branch: `audit/reward-integrity-phase1-20261107`
- Phase 2 feature branch: `feat/server-authoritative-rewards-20261107`
- Phase 2 base commit: `faeb179c337d5c063a266086fc2b97b624a6215e`
- Latest Phase 2 feature-branch checkpoint at this update: `d5fc0b2ecde4fabe7b35b5365e024f0edb34ad98`.
- Latest Phase 2 design document commit: `2043762df53161378b4836b641f95e5899ffb02f`.
- Latest Phase 2 contract document commit: `a17c4efa5b2d884404734065413a81d19e47b932`.
- PR #38 source-recovery merge commit on main: `faeb179c337d5c063a266086fc2b97b624a6215e`
- PR #38: https://github.com/YAbu528/Pylearn/pull/38
- Original Phase 1 handover: https://github.com/YAbu528/Pylearn/blob/audit/reward-integrity-phase1-20261107/docs/REWARD_INTEGRITY_PHASE1_HANDOVER.md
- Phase 2 design: https://github.com/YAbu528/Pylearn/blob/feat/server-authoritative-rewards-20261107/docs/SERVER_AUTHORITATIVE_REWARDS_DESIGN.md

## User's mandatory continuity and quality rules

1. Keep this named handover current throughout substantial work.
2. Record exact branches, commits, files, database objects, implementation state, tests actually run, results, and remaining risks.
3. Clearly distinguish inspected, proposed, implemented, preview-tested, and production-deployed.
4. Never claim a fix or test succeeded without actually inspecting the result.
5. Before ending a substantial session, commit the checkpoint and fetch it again from GitHub to verify the saved content.
6. A new chat must read this file first and should not ask the user to repeat known project context.
7. Work on the Phase 2 feature branch. Do not make production database/function changes without explicit review and approval.
8. Small changes can be made without advance announcement; announce major changes.

## Confirmed weakness baseline

Live Supabase project `vzgbxoxscmlmacxciwze`:

- `award-learning-reward`: ACTIVE version 3, `verify_jwt=true`.
- `award-python-run`: ACTIVE version 1, `verify_jwt=true`.
- The service-role-only `public.award_learning_xp(uuid,text,text,text)` RPC is SECURITY DEFINER, has an empty search_path and explicitly checks the service_role JWT. Keep these protections.
- The RPC currently trusts client-writable `public.lesson_progress` fields: `quiz_best_score`, `completed`, and `challenge_completed`.
- Existing reward values are quiz 15 XP, lesson 20 XP, challenge 30 XP.
- `public.xp_events` deduplicates on `(user_id,event_key)`; existing event keys are `<lesson_id>:<event_type>`.
- Authenticated users can write their own progress rows under RLS but cannot directly write the reward tables.
- `challenge_attempts` is client-originated activity history, not trusted reward evidence.
- Frontend local quiz state and Worker result are currently trusted by UI reward paths.
- The Python-run achievement is requested from local `state.runs >= 1`; the server does not independently verify execution.

Relevant live row counts at prior read-only inspection: 9 profiles/user-stat rows, 126 lesson-progress rows, 87 XP-event rows, 21 achievement rows, 18 challenge-attempt rows. These are historical inspection-time aggregate counts, not live guarantees.

Applied migration IDs at prior inspection: `20261024171501`, `20261024181332`, `20261024181913`, `20261024182004`, `20261025120628`, `20261027163024`, `20261031181048`.

### Protections and user data to preserve

- Existing Supabase accounts and auth providers.
- Existing XP totals, XP event history, achievements and event keys.
- Existing visible lesson progress and cross-device sync.
- Notes, bookmarks, lesson reviews, challenge-attempt history.
- RLS user isolation, service-role-only reward writes, JWT validation and idempotency.
- Sign-in/sign-out and account switching.

Never backfill trusted evidence from old client-writable progress flags. Never reset users or recalculate/delete historical XP or achievements.

## Exact source inventory

Inspected on `feat/server-authoritative-rewards-20261107`:

- `script.js`, blob SHA `a2144b358d104c395c5dd800db76d12ba641af14`.
- `python-worker.js`, blob SHA `77da2d933177045028def3e1837a1c6ee6cf384c`.

### All 14 browser-shipped quiz answer keys

Indexes are zero-based lesson IDs and zero-based answer indexes.

| Lesson ID | Lesson | Quiz answer index | Explanation |
|---:|---|---:|---|
| 0 | Python Basics: variables & print() | 1 | A single `=` assigns the right-side value to the name on the left. |
| 1 | Data Types: strings, integers & floats | 2 | 3.14 has a decimal part, so it is a float. |
| 2 | Operators & input() | 0 | `input()` returns text; `int()` converts numeric text to an integer. |
| 3 | Conditions: if, elif & else | 1 | `=` assigns; `==` compares two values. |
| 4 | Loops: for & while | 0 | `range(1, 5)` produces 1, 2, 3, 4. |
| 5 | Functions: reusable code | 1 | `return` sends a value back to the caller. |
| 6 | Lists & dictionaries | 1 | The first list item is at index 0. |
| 7 | Errors & modules | 1 | Python uses `import` followed by the module name. |
| 8 | String Skills | 0 | `text[0:3]` for `"Python"` returns `"Pyt"`. |
| 9 | Tuples & sets | 1 | A set stores unique elements. |
| 10 | Comprehensions | 0 | `range(3)` gives 0, 1, 2; doubling produces `[0, 2, 4]`. |
| 11 | File handling | 1 | `w` opens a file for writing and replaces old contents. |
| 12 | Object-oriented Python | 0 | An object is an instance of a class. |
| 13 | APIs & JSON | 0 | Python's built-in `json` module parses JSON text. |

The question, options, answer index and explanation are all currently bundled in `script.js` lesson definitions. The future browser payload must not contain the answer index. Explanations can be returned as safe post-submission feedback.

### All objective challenge reward candidates

Current lesson challenge modes by lesson ID:

`0 code, 1 code, 2 predict, 3 debug, 4 code, 5 code, 6 mcq, 7 code, 8 fill, 9 code, 10 debug, 11 code, 12 code, 13 predict`.

Initial server-verifiable challenge scope is deliberately limited to:

| Lesson ID | Mode | Expected answer | Current client normalization |
|---:|---|---|---|
| 2 | predict | `16` | Trim outer whitespace, then case-insensitive string equality. |
| 6 | mcq | answer index `1` (`sum(numbers)`) | Exact integer option index. |
| 13 | predict | `95` | Trim outer whitespace, then case-insensitive string equality. |

Do not use loose substring matching. Pin a validator version and test whitespace/case behavior. Do not award authoritative challenge XP for code, debug or fill modes in the first release. Keep their local feedback only, and never trust a Worker `ok:true` result for XP.

Worker flaw: `python-worker.js` currently uses `validators[Number(validatorIndex)] || "valid = True"`; an invalid index defaults to success. Correct this for local feedback reliability if touching the Worker, but it must never be a server reward gate.

## Proposed server event contract

Proposed Edge Function: `verify-learning-activity`, JWT required. Authenticate with Supabase Auth `getUser(token)`; derive user identity only from the validated JWT.

Endpoint: `POST /functions/v1/verify-learning-activity`

Strict request allowlist:

- Quiz: `{ "lesson_id": "0", "event_type": "quiz", "answer_index": 1 }`
- Lesson: `{ "lesson_id": "0", "event_type": "lesson" }`; server requires verified quiz evidence for that same user and lesson.
- Objective MCQ: `{ "lesson_id": "6", "event_type": "challenge", "answer_index": 1 }`
- Objective prediction: `{ "lesson_id": "2", "event_type": "challenge", "answer": "16" }` or lesson 13 with `"95"`.

Reject or ignore client-supplied `user_id`, XP amount, event key, `ok`, validation result, validator index, and reward amount. Unknown request properties should be rejected to keep the boundary explicit.

Proposed successful response:

```json
{
  "ok": true,
  "status": "recorded",
  "lesson_id": "0",
  "event_type": "quiz",
  "xp_awarded": 15,
  "total_xp": 135,
  "streak": 2,  "newly_unlocked_achievements": [],
  "feedback": {
    "correct": true,
    "explanation": "A single = assigns a value."
  }
}
```

For an already-recorded evidence event, return HTTP 200 with `status: "already_recorded"` and `xp_awarded: 0`. A new evidence row whose legacy XP event key already exists may return `status: "recorded"` and `xp_awarded: 0`; it must not duplicate historical XP. Totals must be server-derived.

Proposed stable error responses:

- 401 `unauthorized`: missing/invalid session.
- 405 `method_not_allowed`: non-POST request.
- 400 `invalid_request`: malformed JSON, unknown property or invalid shape.
- 404 `unknown_lesson`: lesson ID not in the server catalog.
- 409 `quiz_required`: lesson event attempted without verified quiz evidence.
- 422 `invalid_answer`: wrong quiz/challenge answer.
- 422 `unsupported_event`: challenge mode is not in the initial supported set.
- 429 `rate_limited`: bounded abuse/guessing protection.
- 500 `server_error`: transient/internal failure; client may retry safely.

The database transaction must atomically insert private evidence, create/dedupe the existing `xp_events` key, update `user_stats`, and calculate new achievements. Unique evidence key: `(user_id, lesson_id, event_type)`. Existing XP key format remains `lesson_id:event_type`.

## Legacy-account transition UX

- Preserve the user's existing completed/quiz/challenge progress display and existing XP/achievements.
- Never silently convert old client flags into verified evidence.
- When a legacy completed lesson has no trusted quiz evidence, explain that the saved completion remains intact; the learner only needs to retake that short quiz if they want to verify the prerequisite for any lesson reward not already recorded.
- Do not require rereading the lesson or reset its completion state.
- Existing XP event keys remain authoritative for dedupe: if quiz/lesson XP was already granted historically, verification can create missing trusted evidence without granting that XP again.
- If a quiz was historically marked complete but has no trusted evidence, the learner must submit a correct answer to the server before the lesson event can be verified.
- Show pending/network retry separately from incorrect-answer feedback. Never tell the learner XP was earned until the server confirms it.

## Pending request retry and account switching

Use a durable queue namespaced by exact account ID, for example `pylearn_verified_events:<uid>`. Queue only verifier request payloads and local metadata; it is transport state, never evidence. On retry, compare the currently authenticated user ID with the queue namespace before sending. Never submit one account's queued event under another account. Remove requests after a definitive accepted/already-recorded/invalid-answer response; retain only transient network/5xx failures with bounded retry/backoff. Ensure sign-out and account switch do not migrate queue contents.

## Development database — paid branch declined; Free project created

The user explicitly declined a Supabase development branch at **US$0.01344/hour**. Do not create a paid branch unless the user independently reopens that option.

A separate Free project was subsequently authorized and created after a $0 cost quote:
- Organization: `zcenoqlgbbmshhkreceg`, plan `free`.
- Project: `Pylearn-Dev`.
- Project ref: `rhtfripfqwccbhcwgoxy`.
- Region: `eu-west-1`.
- Status: `ACTIVE_HEALTHY`.
- Project creation quote: `$0/month`.
- Production project: `vzgbxoxscmlmacxciwze`, unchanged.

Dev-only fixtures:
- `supabase/tests/fixtures/pylearn_dev_baseline.sql`
- `supabase/tests/fixtures/pylearn_dev_auth_trigger.sql`

Use synthetic test users and data only. Do not copy production users, auth identities, XP history, personal data or secrets. Free project inactivity pausing is acceptable for this test environment. The paid branch remains declined.

## Completed in this conversation

- Re-fetched the original Phase 1 handover and Phase 2 design before continuing.
- Re-inspected current feature-branch `script.js` and `python-worker.js`.
- Extracted all 14 quiz answer indexes and the 3 objective challenge expected answers/normalization rules.
- Rechecked Supabase project details and development branches (none found).
- Retrieved current development branch hourly cost quote.
- No source code or database was changed during inspection.

## Exact next session entry point

1. Read this handover first, then fetch the Phase 2 design and contract documents on `feat/server-authoritative-rewards-20261107`.
2. Add the Vercel feature-preview origin to Supabase Pylearn-Dev Authentication → URL Configuration → Redirect URLs. Current branch alias: `https://pylearn-git-feat-server-authoritative-abc05f-yabu528s-projects.vercel.app/**`.
3. Test email signup/sign-in with a synthetic development account only. Social provider credentials were intentionally not copied; social buttons are hidden in preview.
4. Run authenticated Edge Function tests and mobile browser regression in Android Chrome and Samsung Internet.
5. Fix any failures and re-run the source/SQL test matrix. Keep all work on the feature branch and Pylearn-Dev.
6. Do not deploy any migration/function or merge to production without a separate review and explicit user approval. The production `award-python-run` endpoint remains a separate hardening/retirement item; code-run achievement is deferred.
7. Keep this handover current and fetch it again after substantial checkpoints.

## Companion contract document

The full API request/response contract, 14 quiz answer indexes, objective challenge normalization, legacy-account transition, and development-environment gate are also recorded in [SERVER_AUTHORITATIVE_REWARDS_CONTRACT.md](https://github.com/YAbu528/Pylearn/blob/feat/server-authoritative-rewards-20261107/docs/SERVER_AUTHORITATIVE_REWARDS_CONTRACT.md) on `feat/server-authoritative-rewards-20261107`.


## Session checkpoint — Pylearn-Dev reward-integrity implementation started (2026-11-07)

### Environment
- Pylearn-Dev: ref `rhtfripfqwccbhcwgoxy`, organization `zcenoqlgbbmshhkreceg`, Free plan, region `eu-west-1`, status `ACTIVE_HEALTHY`, verified project creation quote $0/month.
- Production Pylearn remains `vzgbxoxscmlmacxciwze`; no production writes or deployments were made.
- Paid Supabase preview branch at US$0.01344/hour remains declined.

### Dev database and migrations
- Dev-only baseline fixture: `supabase/tests/fixtures/pylearn_dev_baseline.sql`.
- Dev-only Auth trigger fixture: `supabase/tests/fixtures/pylearn_dev_auth_trigger.sql`; mirrors production `handle_new_user` to create profile and user_stats rows for synthetic users.
- Additive migration applied only to Pylearn-Dev: `20261107194500_server_authoritative_learning_rewards.sql`.
- Explicit private-table deny-policy migration applied only to Pylearn-Dev: `20261107200500_private_reward_tables_deny_policies.sql`.
- Private evidence and attempt tables are not browser-readable. Public RPC shims are SECURITY INVOKER and execute-only for service_role; private SECURITY DEFINER implementations use an empty search_path and explicit service_role JWT checks.
- Old `public.award_learning_xp` fails closed in Pylearn-Dev. It rejects the legacy client-progress flag path.
- Rate limit: 10 attempts per 10 minutes per user/lesson/event. Answers and learner code are not stored.

### Edge Function and frontend
- `verify-learning-activity` deployed to Pylearn-Dev, ACTIVE version 1, `verify_jwt=true`.
- Function validates the JWT with Auth `getUser`, derives user ID from the authenticated session, validates all 14 quiz answer indexes and objective challenge answers for lesson IDs 2, 6 and 13, then calls the atomic RPC.
- Frontend `script.js` on the feature branch no longer ships the 14 quiz answer indexes or objective challenge expected answers. Quiz and supported objective challenge submissions use the verifier.
- Account-scoped retry queue key: `pylearn_verified_events:<uid>`. It retains transient network/5xx failures and cannot submit one user's queue under another account.
- Old flag-based reward replay and the `award-python-run` frontend call were removed. Code/debug/fill challenges keep local feedback but award no XP until trusted validators exist.
- Visible progress upserts, notes, bookmarks, reviews and challenge-attempt history remain independent.
- Vercel preview deployments use Pylearn-Dev. GitHub Pages and stable Vercel domains remain on production. Preview social sign-in is hidden because OAuth credentials were intentionally not copied.

### Tests actually run
- SQL transaction assertions passed for service-role authorization, forged-progress legacy RPC rejection, lesson quiz prerequisite, 10/10 rate limit, quiz +15 XP, lesson +20 XP, supported challenge +30 XP, duplicate idempotency, achievement unlocks, unsupported challenge rejection and legacy XP-event deduplication.
- Auth bootstrap transaction confirmed synthetic auth user creates profile and user_stats.
- Both SQL test transactions rolled back; post-test counts verified zero synthetic auth users, profiles, user_stats, XP events, evidence rows and attempts.
- Supabase security advisor returned no lints.
- GitHub Actions run 4 passed source checks (Node syntax checks for script.js and python-worker.js plus answer-key/legacy-call guards).
- Vercel preview deployment for feature branch reached READY; deployed script inspected to confirm preview dev-project routing, no client answer keys and no legacy reward calls.

### Remaining gates / risks
- Add current Vercel preview origin to Pylearn-Dev Auth Redirect URLs: `https://pylearn-git-feat-server-authoritative-abc05f-yabu528s-projects.vercel.app/**`.
- Complete authenticated browser testing and Android Chrome/Samsung Internet regression.
- No authenticated browser invocation of the Edge Function has been completed yet.
- Production still has the audited legacy reward path and the separate `award-python-run` endpoint active until a separately approved production rollout. Do not say the weakness is fixed in production.
- Do not merge or deploy to production without a complete test matrix, rollback review and explicit user approval.

### Latest feature-branch references
- Branch: `feat/server-authoritative-rewards-20261107`
- Latest feature-branch HEAD after documentation updates: `2043762df53161378b4836b641f95e5899ffb02f`.
- Latest app-source preview deployment commit: `d5fc0b2ecde4fabe7b35b5365e024f0edb34ad98` (Vercel READY).
- Design doc commit: `2043762df53161378b4836b641f95e5899ffb02f`.
- Contract doc commit: `a17c4efa5b2d884404734065413a81d19e47b932`.
- Preview alias: `pylearn-git-feat-server-authoritative-abc05f-yabu528s-projects.vercel.app`.


## Session checkpoint — preview/auth readiness inspection (2026-11-09)

### Work completed in this session

- Re-read this canonical handover, plus:
  - `docs/SERVER_AUTHORITATIVE_REWARDS_DESIGN.md` on `feat/server-authoritative-rewards-20261107`.
  - `docs/SERVER_AUTHORITATIVE_REWARDS_CONTRACT.md` on `feat/server-authoritative-rewards-20261107`.
- Verified Pylearn-Dev still reports `ACTIVE_HEALTHY` at ref `rhtfripfqwccbhcwgoxy`.
- Verified Edge Function `verify-learning-activity` is still `ACTIVE`, version 1, with `verify_jwt=true`.
- Verified Phase 2 feature branch HEAD before this documentation checkpoint: `2043762df53161378b4836b641f95e5899ffb02f`.
- Verified Vercel deployment for that feature-branch HEAD is READY:
  - Deployment ID: `dpl_8bSCC1oS5CNjsXWuXUREwnK8cSqx`.
  - Deployment URL: `https://pylearn-l5p4aj3jk-yabu528s-projects.vercel.app`.
  - Branch alias: `https://pylearn-git-feat-server-authoritative-abc05f-yabu528s-projects.vercel.app`.
  - The branch alias matches the preview origin recorded in the previous checkpoint.
- Retrieved the branch alias page successfully (HTTP 200) and inspected the deployed `script.js`:
  - Preview uses Supabase project ref `rhtfripfqwccbhcwgoxy`.
  - Frontend invokes `verify-learning-activity`.
  - No `award-learning-reward` frontend call was found.
  - The deployed frontend does not include the quiz answer-key field `quiz.answer`.  - Preview sign-up sets `emailRedirectTo: location.origin`; the production path remains `https://yabu528.github.io/Pylearn/`.
- Retrieved the deployed Edge Function source and confirmed its CORS allowlist includes the branch preview alias pattern, GitHub Pages, and the stable PyLearn Vercel domain.
- User stated in the preceding conversation that the preview redirect URL had already been added to Pylearn-Dev. The branch alias was independently confirmed from Vercel deployment metadata. **The Supabase Auth URL Configuration itself was not independently read back** because the available Supabase connection does not expose an Auth configuration read action.
- No application source, database schema/data, Edge Function, or production resource was changed in this session. No authenticated browser test has yet been run.

### Current status (supersedes the earlier pending redirect note)

- Preview deployment and branch alias: **inspected; READY**.
- Preview-to-development Supabase routing: **inspected in deployed script**.
- Edge Function deployment/JWT setting: **inspected; ACTIVE version 1; JWT required**.
- Redirect allowlist: **user-reported as added; exact Supabase setting not independently read back**.
- Authenticated signup, email confirmation redirect, sign-in, reward requests, retry behavior, account switching, and mobile regression: **not yet tested**.
- Production: **unchanged**. No production rollout is authorized by this checkpoint.

### Exact next actions

1. Use only the Vercel preview branch alias:
   `https://pylearn-git-feat-server-authoritative-abc05f-yabu528s-projects.vercel.app/`.
2. In the preview, create or use a **synthetic development-only account**. Do not use production accounts for this test and do not send passwords or email verification codes in chat.
3. Verify that the confirmation email arrives and that its link returns to the same preview alias (not GitHub Pages or the stable production domain). If it does not, record the exact error and inspect the Auth redirect/template configuration before changing anything.
4. Sign in and verify the authenticated session survives reload. Then test one quiz submission and inspect the server-confirmed XP response and the corresponding dev database rows. Use a disposable synthetic account and avoid creating unnecessary test data.
5. Test negative cases and idempotency: incorrect answer, lesson completion without verified quiz evidence, duplicate accepted submission, and unsupported challenge mode. Confirm no client-only result grants XP.
6. Test sign-out and account switching; then run the same focused flow in Android Chrome and Samsung Internet.
7. After each code/config change, update this handover with exact files, tests/results, branch and commit SHA. Commit the handover checkpoint, then fetch it again from GitHub and verify the saved text. Do not merge or deploy to production without a separate review and explicit user approval.

### Reference state for this checkpoint

- Canonical handover branch: `audit/reward-integrity-phase1-20261107`.
- Canonical handover path: `docs/PYLEARN_WEAKNESSES_UPDATED.md`.
- Feature branch: `feat/server-authoritative-rewards-20261107`.
- Feature branch HEAD before this handover update: `2043762df53161378b4836b641f95e5899ffb02f`.
- READY preview deployment: `dpl_8bSCC1oS5CNjsXWuXUREwnK8cSqx`.
- READY preview alias: `pylearn-git-feat-server-authoritative-abc05f-yabu528s-projects.vercel.app`.
- Pylearn-Dev project ref: `rhtfripfqwccbhcwgoxy`.
- Active Edge Function: `verify-learning-activity`, version 1, `verify_jwt=true`.


## Session record — missing signup email investigation and OTP requirement (2026-11-09)

### User decisions and required behavior

- The user confirmed that email-code verification is required **only during new account registration**.
- Existing users must continue to sign in with their existing email + password flow. Do not add an OTP challenge to ordinary password sign-in.
- The user explicitly rejected **all paid options** for email delivery. Do not configure paid SMTP, create paid accounts, enable paid add-ons, or incur any cost without a new explicit decision. Current instruction is to pursue a genuinely free path only.
- Desired registration UX: after signup, show six separate digit boxes; send a six-digit code to the submitted email; verify the code on the PyLearn preview; only then complete/activate registration.
- Desired email branding: display sender name **PyLearn**, not Supabase. This is a requirement to investigate, not yet implemented.

### What was inspected in this session

- Re-fetched this canonical document from `audit/reward-integrity-phase1-20261107` before work. Starting blob SHA: `f7ed216f94838b7864429fcbb0d26c93904a9462`.
- Re-fetched feature-branch `script.js` at `feat/server-authoritative-rewards-20261107`. Blob SHA: `43a2f00237972dbf449fc1787eab965b88978684`.
- Re-inspected the signup form in `index.html`. Blob SHA: `2d296b774e979b82909d9afecaed6233e96c04fa`.
- Confirmed the current feature-preview signup implementation calls `supabaseClient.auth.signUp({ email, password, options: { emailRedirectTo: ... } })`. If there is no immediate session, it tells the user to check email for a **confirmation link**, then return and sign in. No six-digit OTP entry UI or `verifyOtp` signup handler exists in the inspected source excerpt.
- Confirmed the preview selects Pylearn-Dev project ref `rhtfripfqwccbhcwgoxy`; production routing remains separate.
- Confirmed Pylearn-Dev project status is `ACTIVE_HEALTHY`, region `eu-west-1`. This was a read-only project metadata check.

### Evidence from Pylearn-Dev Auth logs for the failed registration

- Read the development project's unified logs, filtering Auth/email-related events.
- At `2026-11-09T16:38:24Z`, Auth recorded `user_confirmation_requested` for an email signup.
- At `2026-11-09T16:38:25Z`, Auth recorded a `mail.send` event with mail type `confirmation`, using the default sender `noreply@mail.app.supabase.io`.
- The signup API request completed with HTTP 200 and came from the PyLearn feature-preview alias.
- These records establish that the Auth signup path requested confirmation and emitted a mail-send event. **They do not prove inbox delivery, acceptance by the recipient's mail server, or successful arrival in Inbox/Spam.** No delivery receipt or bounce evidence was established in this inspection.
- A detail to verify privately with the user: the recipient domain visible in the Auth log appears to be `gmile.com`. If the intended address was a Gmail address, this may be a spelling error. Do not repeat the full address in this document or in user-facing messages.
- A first query against the logs used a nonexistent `log_level` column and returned a schema error; the query was corrected by removing that column. The corrected read-only query returned the Auth and mail events described above.

### Supabase email-delivery constraints discovered in current documentation

- Current Supabase documentation says the built-in/default SMTP service is for development/testing and is heavily restricted. Without custom SMTP, it only sends to pre-authorized addresses belonging to the project's organization team; other destinations can fail as unauthorized. It also has a project-wide hourly rate limit and no delivery SLA.
- The same documentation says custom SMTP is needed to send Auth emails to arbitrary end-user addresses. The documented SMTP setup includes a sender email and `smtp_sender_name`, which is where a branded sender name such as PyLearn is configured.
- Consequently, the current free built-in SMTP service is **not a viable public-user email-delivery solution** for PyLearn. Adding ordinary learners to the Supabase organization team is not an acceptable production workaround. It could at most be used for controlled team-member testing, and must not be treated as scalable public signup delivery.
- No paid SMTP provider was selected or configured. No email settings were changed.
- Documentation consulted:
  - Supabase “Send emails with custom SMTP”: https://supabase.com/docs/guides/auth/auth-smtp
  - Supabase “Test auth flows”: https://supabase.com/docs/guides/auth/testing-auth-flows
  - Supabase password-based Auth: https://supabase.com/docs/guides/auth/passwords

### Technical design direction for the requested six-digit code

- Supabase Auth supports email OTP templates using the `{{ .Token }}` template variable and client-side verification through `supabase.auth.verifyOtp(...)`. The signup-specific flow must be confirmed against the current supabase-js version/API before implementation.
- The OTP should be requested as part of the email/password **signup confirmation** flow, not as a second factor on every sign-in.
- The browser UI should provide six accessible one-character numeric inputs (with paste/autofill support, focus movement, keyboard navigation, and a single combined code value), a Verify action, clear invalid/expired-code feedback, and a resend action that respects Auth rate limits.
- Preserve password signup, existing password sign-in, existing social sign-in behavior outside preview, account data, and reward integrity. Do not disable email confirmation or auto-confirm unverified users as a shortcut.
- Branding the body/subject of an email template may be possible independently, but the **From display name** is controlled by the configured mail sender/SMTP settings. With the current default Supabase sender, do not claim that the sender can be changed to PyLearn unless a supported free configuration is verified.

### Current result and scope boundaries

- **Root-cause evidence:** Auth attempted the confirmation-mail send through Supabase's default sender; delivery was not proven. Supabase's documented default SMTP recipient restrictions are a likely explanation if the address is not a pre-authorized organization-team address. The apparent recipient-domain spelling also needs user confirmation. Neither should be stated as a conclusively proven bounce cause.
- **OTP implementation:** not started.
- **Six-box UI:** not implemented.
- **Email template / sender settings:** not changed.
- **Paid services:** none selected or configured; user explicitly disallows paid options.
- **Application source, database schema/data, Edge Functions, Auth configuration, and production resources:** unchanged in this session.
- **Production:** untouched.

### Next actions — continue from here

1. Ask the user to confirm privately whether the email address entered during signup was spelled correctly (especially its domain); do not ask them to post the full address or any password/code in chat.
2. Determine whether the recipient is an authorized member of the Supabase organization team. Do not add anyone to the team without the user's explicit approval and do not treat team membership as the public delivery solution.
3. Inspect current Supabase Auth email OTP documentation and the exact `verifyOtp` signup type for the installed supabase-js version used by this static frontend. Establish whether Pylearn-Dev can send a test OTP to the user's authorized address using its existing free built-in SMTP.
4. Before implementing the OTP flow, decide and document a genuinely free email-delivery route for arbitrary PyLearn users. If none is available without a paid provider/domain or unsuitable restrictions, report that limitation honestly and ask the user how to prioritize the requirement; do not silently substitute a paid service or weaken email verification.
5. If a viable free test route exists, implement on `feat/server-authoritative-rewards-20261107` only: OTP signup request, six-box UI, signup OTP verification, resend/rate-limit feedback, and keep ordinary email/password sign-in unchanged. Do not alter production Auth.
6. Investigate whether sender-name branding is possible with the chosen no-cost route. Do not claim “From: PyLearn” until an actual received test email proves it.
7. Deploy only to the existing Vercel feature preview and Pylearn-Dev. Run registration, wrong-code, expired-code, resend, successful verification, duplicate signup, existing-user password sign-in, reload/session, and Android Chrome/Samsung Internet tests.
8. Record each source/configuration change, exact branch and commit, deployment ID/URL, test evidence, failures and next steps in this canonical handover. After every checkpoint update, fetch this file again and verify the saved text. No production changes or paid services without separate explicit approval.

### Source branch reference at start of this investigation

- Feature branch: `feat/server-authoritative-rewards-20261107`.
- Inspected `script.js` blob SHA: `43a2f00237972dbf449fc1787eab965b88978684`.
- Inspected `index.html` blob SHA: `2d296b774e979b82909d9afecaed6233e96c04fa`.
- Feature branch source was read only; no new feature-branch commit was created in this investigation.
- Canonical handover branch: `audit/reward-integrity-phase1-20261107`.


## Session record — OTP signup protocol and free email-provider research (2026-11-09, continuation)

### User's standing rule reaffirmed

The user clarified that “don't forget the rule” refers to the previously established quality/continuity requirements. In particular:
- Never report a fix as complete unless the relevant code/configuration has been inspected and the actual behavior tested.
- Preserve the canonical chronological handover after each substantive work step; record findings and evidence, then fetch the saved document again to verify it.
- Keep production untouched and do not incur any cost or enable paid services without explicit approval.

### Read-only inspection performed in this continuation

- Re-read the canonical handover on `audit/reward-integrity-phase1-20261107`; starting blob SHA was `9d67b803482d8809f4dfdb19c6275ba4b7941d66`.
- Re-fetched `script.js` from `feat/server-authoritative-rewards-20261107`; blob SHA remains `43a2f00237972dbf449fc1787eab965b88978684`.
- The current frontend still calls `supabaseClient.auth.signUp({ email, password, options: { emailRedirectTo } })`, then shows a message telling the user to check email for a confirmation link and return to sign in.
- The ordinary sign-in handler still uses `signInWithPassword`. It is a separate handler and must remain unchanged by the signup OTP work.
- No `verifyOtp` or `resend` call exists in the inspected `script.js` source. There is no six-digit signup verification UI in the current inspected source.
- The development Supabase project `rhtfripfqwccbhcwgoxy` was read again and reports `ACTIVE_HEALTHY`, region `eu-west-1`, database engine PostgreSQL 17. Production project `vzgbxoxscmlmacxciwze` was not changed.
- No frontend, Supabase configuration, schema, Edge Function, or production resource was changed during this continuation.

### Current Supabase OTP API behavior verified against official docs

Official references consulted:
- JavaScript verify OTP: https://supabase.com/docs/reference/javascript/auth-verifyotp
- JavaScript resend: https://supabase.com/docs/reference/javascript/auth-resend
- Email templates: https://supabase.com/docs/guides/auth/auth-email-templates
- Passwordless email OTP guide: https://supabase.com/docs/guides/auth/auth-email-passwordless

Findings:
- Supabase's current JavaScript reference explicitly demonstrates signup OTP verification as `supabase.auth.verifyOtp({ email, token, type: 'email' })`.
- The current passwordless guide also documents six-digit email OTP verification using `type: 'email'`. This is the correct verification call shape for the email token in the documented flow; do not blindly substitute `type: 'signup'` here.
- Resending an existing signup confirmation is a distinct call: `supabase.auth.resend({ type: 'signup', email, options: { emailRedirectTo } })`.
- The email template must include `{{ .Token }}` to deliver a code rather than only a confirmation link. The template subject/body can be branded, but this does not itself change the SMTP envelope/From identity.
- OTP expiry and request rate limits are Auth configuration values; the guide documents a default one-minute resend interval and one-hour validity in the current reference material. Preserve server-enforced limits and show clear UI feedback; do not implement client-side bypasses.
- The `EmailOtpType` TypeScript union includes both `signup` and `email` values, but the current verifyOtp signup example and guide use `email`; resend uses `signup`. Follow the documented method-specific examples.
- The browser source uses the global `window.supabase.createClient` and the inspected script contains no package import. The exact CDN supabase-js version still needs to be extracted from the script tags in `index.html` before implementation; do not assume a package version.
### Free email provider research — no service selected or connected

Official references consulted:
- Supabase SMTP restrictions: https://supabase.com/docs/guides/auth/auth-smtp
- Mailjet free plan: https://documentation.mailjet.com/hc/en-us/articles/19154256993051-Understanding-Mailjet-Free-Plan-Limits
- Mailjet sender onboarding: https://documentation.mailjet.com/hc/en-us/articles/37251169295003--Quick-Start-with-Mailjet
- Brevo free plan: https://help.brevo.com/hc/en-us/articles/208580669-FAQs-What-are-the-limits-of-the-Free-plan
- Brevo sender requirements: https://help.brevo.com/hc/en-us/articles/14925263522578-Comply-with-Gmail-Yahoo-and-Microsoft-s-requirements-for-email-senders
- Resend pricing: https://resend.com/pricing

Findings:
- Supabase built-in SMTP is currently limited to pre-authorized organization-team email addresses and a very low project rate limit (currently documented as 2 messages/hour); it is explicitly best-effort and not a public signup mail solution.
- Mailjet currently advertises a no-cost tier of 6,000 emails/month, capped at 200/day, with SMTP relay. Its current onboarding guide says a sender email address can be added and verified via a confirmation link; a domain can alternatively be verified through DNS. This makes Mailjet a candidate worth checking further, but it is not yet proven that a non-domain sender can reliably deliver to public Gmail/Outlook recipients or satisfy their current sender-authentication rules. Do not configure it or represent it as a confirmed solution yet.
- Brevo currently advertises 300 emails/day on its free tier. Its current documentation says domain authentication is mandatory for transactional SMTP, free-mail sender domains such as Gmail cannot be authenticated, and free email sender addresses may be rewritten to a Brevo-managed domain. Therefore it does not currently meet the user's PyLearn From-branding requirement without a domain the user controls.
- Resend currently advertises 3,000 emails/month and 100/day on its free tier, but its onboarding examples require a verified sending domain for sending to arbitrary users; its test sender is restricted to the account owner's address. It is not currently a no-domain public signup solution.
- A custom SMTP provider can set Supabase's `smtp_sender_name` to `PyLearn`, but the actual received message must be inspected before claiming that recipients see the requested sender name.
- No provider account was created, no SMTP credentials were requested or stored, no service was connected, and no billing or paid feature was enabled.

### Recipient-domain confirmation remains pending

The prior Auth log investigation showed the attempted recipient's domain as `gmile.com`. The user has not yet confirmed whether that was intentional or a typo for `gmail.com`. Do not reproduce the full address in notes or chat. Before attempting a live recipient test, obtain that simple domain confirmation; do not ask the user to share their full email, password, or OTP.

### Next actions

1. Extract the exact Supabase JS CDN URL/version from the `index.html` script tags on the feature branch.
2. Continue checking Mailjet's sender-address-only requirements and Gmail/Outlook deliverability rules. Keep this a read-only evaluation until there is a verified free option and the user explicitly authorizes connecting it.
3. Await the user's confirmation of the recipient-domain spelling before any live delivery test.
4. If no free route can meet public-recipient delivery and PyLearn sender branding without a user-owned domain, explain that constraint plainly; do not disable email verification or auto-confirm accounts.
5. Only after a viable delivery route is established, implement signup OTP on `feat/server-authoritative-rewards-20261107`, with six digit boxes, paste/autofill/accessibility support, wrong/expired-code feedback, resend rate-limit feedback, and signup-only verification. Keep `signInWithPassword` unchanged.
6. Preview-test all relevant cases in Pylearn-Dev and on Android Chrome and Samsung Internet. Do not claim success until those tests have actually been run and observed.


### Supabase JS CDN version extraction completed

The feature-branch `index.html` was inspected in full enough to locate the script imports:
- Line 459: `<script src="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2"></script>`
- Line 460: `<script src="script.js?v=feature-navigation-20261105-1"></script>`
- `@supabase/supabase-js@2` is a floating major-version CDN selector, not an exact pinned release. There is no package lock or imported package version in the inspected frontend path.
- Before changing auth behavior, choose and pin a tested exact v2 release in the CDN URL (and record the selected version) rather than allowing the dependency to change silently. Validate that the selected release retains the documented `signUp`, `verifyOtp`, and `resend` API shapes.
- This is an inspection finding only; `index.html` was not changed.


## Session record — recipient corrected to Gmail; Mailjet sender feasibility decision (2026-11-09)

### User clarification

The user confirmed that the recipient domain in the failed signup attempt was intended to be `gmail.com`, not `gmile.com`. The prior log observation was therefore a typing error in the attempted recipient address, not evidence that the user intended a different mail provider. Do not record or expose the full recipient address.

### Mailjet sender feasibility research completed

Current official Mailjet documentation and Gmail sender guidance were reviewed:
- Mailjet free plan limits: https://documentation.mailjet.com/hc/en-us/articles/19154256993051-Understanding-Mailjet-Free-Plan-Limits- Mailjet sender address validation: https://documentation.mailjet.com/hc/en-us/articles/360042759253-How-to-add-a-sender-address
- Mailjet warning about free webmail sender addresses: https://documentation.mailjet.com/hc/en-us/articles/19308800104091-Why-you-should-avoid-free-webmail-as-a-sender-address
- Mailjet SPF/DKIM and domain authentication: https://www.mailjet.com/email-playbook/deliverability/domain-authentication/
- Mailjet quick start (updated 2026-11-03): https://documentation.mailjet.com/hc/en-us/articles/37251169295003--Quick-Start-with-Mailjet
- Gmail sender requirements: https://support.google.com/mail/answer/81126

Findings:
- Mailjet Free currently advertises $0/month, no credit card required to sign up, SMTP/API access, 6,000 messages/month and 200/day. This is a genuine free quota, but the quota alone does not establish that the desired sender setup is deliverable.
- Mailjet permits an individual sender address to be added and validated by clicking a confirmation link sent to that address. This is not the same as authenticating the sender domain.
- Mailjet explicitly warns that using Gmail/Outlook/Yahoo free-webmail addresses as the sender can cause spam placement or non-delivery. Its SPF/DKIM guidance says domain authentication requires control of the sending domain's DNS and cannot be configured for free-webmail domains.
- Gmail's current sender requirements say senders must authenticate their sending domain with SPF or DKIM and warns against impersonating Gmail From headers.
- Therefore, using the user's personal Gmail address as Mailjet's sender—even if the address can be verified—would not be a dependable or appropriate public signup-email solution. A display name of `PyLearn` does not solve sender-domain authentication and does not prove that recipients will see a trustworthy, authenticated PyLearn sender.
- Mailjet remains a possible free SMTP relay only if PyLearn can use a domain it controls and configure the required SPF/DKIM records. No domain ownership or DNS access has yet been established.
- No Mailjet account was created, no sender was registered, no API/SMTP credentials were generated, and no provider was connected.

### Decision and current status

- Do not configure Mailjet using a personal Gmail From address as a workaround.
- Do not claim that the sender name will appear as `PyLearn` until a real received message confirms it.
- The recipient typo is resolved: the intended recipient provider is Gmail.
- A free public signup email route with authenticated PyLearn branding is **not yet established**. A domain under the user's control with DNS access may make a free-tier SMTP route feasible, subject to the provider's actual verification and test delivery.
- Supabase built-in SMTP remains unsuitable for public signups because its default service is restricted to pre-authorized team addresses and is best-effort.
- No code, Auth settings, database, Edge Function, Vercel deployment, or production resource was changed in this continuation.

### Next decision needed

Ask whether the user owns or can manage DNS for any custom domain (not merely the GitHub Pages URL). If yes, assess whether it can be used for an authenticated sender on a free SMTP tier. If no, explain that the requirements—public Gmail delivery, no paid service, no owned domain, and authenticated `PyLearn` sender identity—may not all be achievable simultaneously with a dependable provider. Do not quietly relax any of the requirements.

### Exact handover state

- Canonical branch: `audit/reward-integrity-phase1-20261107`
- Canonical file: `docs/PYLEARN_WEAKNESSES_UPDATED.md`
- Feature source branch: `feat/server-authoritative-rewards-20261107`
- Signup source still uses confirmation-link `signUp`; ordinary sign-in still uses `signInWithPassword`.
- No OTP UI or `verifyOtp`/resend handler has been implemented.
- The next implementation step remains blocked on establishing a viable free, authenticated email sender. Keep production untouched and require explicit approval before connecting any provider.


## Standing project continuity and evidence rule — user-mandated (2026-11-09)

This rule is mandatory for every future PyLearn session and must be read before project work resumes.

### Canonical record
- The single source of truth is this file: `docs/PYLEARN_WEAKNESSES_UPDATED.md`.
- Repository: `YAbu528/Pylearn`.
- Canonical handover branch: `audit/reward-integrity-phase1-20261107`, unless a later entry explicitly changes it.
- Do not create a parallel weakness report, replace this record with a summary, or rely only on chat memory.
- Before making a project change, fetch and read the latest version of this file. Continue from its exact latest checkpoint.
- After every substantive inspection, discovery, attempt, failure, decision, implementation, test, or change in next steps, append a dated, structured entry here. Record negative results and unsuccessful attempts, not just successes.
- Save the entry to GitHub with a clear commit message. Then fetch the file again and verify that the new entry was actually saved. Report the commit SHA and new blob SHA.
- Never say an entry was saved, committed, deployed, tested, or fixed unless the corresponding operation succeeded and was independently checked.
- If a change cannot be committed immediately, state that clearly and preserve the exact unsaved work in the chat until it can be recorded. Do not silently treat an unsaved note as part of the canonical document.

### Required structure for every work entry
Record:
1. Date and session purpose.
2. Starting branch, commit SHA, file path and relevant blob SHA.
3. User decisions, constraints and approvals, including explicit refusals and cost limits.
4. What was inspected, including exact files/configuration/resources and relevant versions or identifiers.
5. Every attempt made, with outcome; include failures, errors, limitations and what was not established.
6. Changes actually made, with exact files, branch and commit SHA. If no changes were made, say so explicitly.
7. Tests actually run, environment/device, expected result and observed result. Separate inspected, tested, user-reported and unverified states.
8. Production/development impact and confirmation of what was not touched.
9. Current status and unresolved risks.
10. Exact next actions in plain English, in order.
11. A traceability table containing a stable task ID, planned/actual commit message, branch, commit SHA (or explicitly “PENDING — not committed”), and verification status. Never invent a SHA or attach a future commit SHA before it exists.

### Strict verification and safety boundaries
- Inspection is not testing. A successful deployment is not proof of correct runtime behavior. A user report is not independent verification. Label evidence accurately.
- Never describe a weakness as fixed until the relevant behavior has been tested and the result observed. If only source inspection was performed, say “inspected, not runtime-tested.”
- Keep production untouched unless the user gives separate explicit approval for the specific production change.
- Do not incur costs, select paid plans, enable paid features, or create billable resources without the user's explicit approval. The user's prior rejection of the US$0.01344/hour Supabase development branch remains binding.
- Use the existing free Pylearn-Dev environment and feature preview where appropriate; use synthetic accounts/data only.
- Keep work on a feature branch and preview first. Do not merge or deploy to production without a separate review and explicit approval.
- Do not expose secrets, passwords, OTPs, API keys, private user data, or full email addresses in this document.
- If a chat is approaching its context limit, create and verify a complete checkpoint here before switching chats. The next chat must retrieve this file first and continue from the last verified entry.

### User's latest email-delivery constraint
- The user confirmed they do **not** own or have access to DNS settings for any custom domain.
- This is now a firm constraint unless the user later changes it. Do not assume a custom domain can be acquired, configured, or used.
- The required signup behavior remains: six-digit email code only for new account registration; ordinary existing-user email/password sign-in remains unchanged.
- The user has not authorized any paid email service. No paid option is allowed.
- No email provider has been selected or connected, and no SMTP credentials exist in this workflow.

## Session record — no custom-domain DNS access; email path decision pending (2026-11-09)

### User clarification
The user explicitly answered that they do not own or have access to DNS settings for any custom domain. This removes the custom-domain authentication route previously considered for free SMTP providers. The user also issued the strict canonical-record rule above and requires every discovery, attempt, failure, decision, next action and commit reference to be saved in this file for future-chat continuity.

### Current evidence-based position
- Supabase built-in SMTP remains restricted to authorized team addresses and is not an acceptable public signup mail route.
- Mailjet sender-address-only verification does not provide authenticated domain identity; its own guidance warns against free-webmail sender addresses. A personal Gmail sender is not an acceptable dependable public service workaround.
- Brevo's documented sender/domain restrictions do not meet the requested branded sender requirement without a domain.
- Resend's public-user sending path requires a verified domain; its test sender is not a public signup solution.
- The user has no custom-domain DNS access, and no provider has been authorized or connected.
- Therefore, **a dependable free public signup email route that also presents an authenticated PyLearn sender identity has not been established**. Do not present the earlier provider candidates as a working solution.
- The six-digit OTP UI and verification handler remain unimplemented. The existing signup flow still uses Supabase confirmation-link behavior; ordinary password sign-in uses `signInWithPassword`.- No code, Auth configuration, database, Edge Function, Vercel deployment, or production resource was changed as part of this decision.

### Next move — research alternatives before implementation
1. Investigate whether a no-cost, no-user-domain route can meet public Gmail delivery and signup-only six-digit OTP, using a provider-managed sender identity (for example, a managed authentication email service). Check current official pricing, free-tier limits, sender requirements, account eligibility and whether it can integrate without replacing or weakening the existing Supabase account model.
2. Consider whether a managed sender that displays its own service identity is acceptable. Do **not** assume this relaxes the user's PyLearn sender-branding requirement; ask before adopting it if that is the only free route.
3. Compare the cost and migration risks of keeping Supabase Auth versus an alternative identity provider. Do not migrate users or change auth architecture during research.
4. If no acceptable free route exists, present the real constraint and ask the user to choose which requirement (sender branding, no-domain requirement, or public email OTP) may be relaxed. Do not silently disable email verification, auto-confirm accounts, substitute a link, or impose OTP on existing sign-ins.
5. Only after a feasible route and user approval are established, implement on `feat/server-authoritative-rewards-20261107`, deploy only to Pylearn-Dev and the Vercel preview, and run the complete signup/sign-in/mobile test matrix. Production remains untouched.

### Traceability / planned work
| Task ID | Work | Branch | Planned commit message | Commit SHA | Status |
|---|---|---|---|---|---|
| EMAIL-ALT-01 | Research managed-sender free alternatives and Supabase-compatible integration | `feat/server-authoritative-rewards-20261107` (research first; no code change) | `docs: evaluate free signup email delivery without custom domain` | PENDING — not committed | Next |
| EMAIL-OTP-02 | Implement six-digit signup-only OTP if a compliant route is approved | `feat/server-authoritative-rewards-20261107` | `feat(auth): add signup-only email OTP verification` | PENDING — not authorized/implemented | Blocked |
| EMAIL-TEST-03 | Preview and Android regression tests after implementation | Feature preview / Pylearn-Dev only | `test(auth): verify signup OTP and existing sign-in flows` | PENDING — not run | Blocked |
| PROD-REVIEW-04 | Review production rollout separately | Production | No production commit planned | PENDING — requires separate explicit approval | Not authorized |

### Record update status
This entry is being appended to the canonical handover on `audit/reward-integrity-phase1-20261107`. It records the user's DNS clarification and continuity rule. It does not claim that the email-delivery issue is solved.


## Session record — managed authentication provider alternative evaluated (2026-11-09)

### Purpose
Continue EMAIL-ALT-01 by checking whether a managed authentication service could provide six-digit signup verification without requiring the user to own a custom domain or operate SMTP. This was read-only research. No provider account was created or connected.

### Candidate examined: Clerk Hobby

Official Clerk documentation and current pricing were reviewed:
- Pricing: https://clerk.com/pricing
- Email/password signup with verification code: https://clerk.com/docs/guides/development/custom-flows/authentication/email-password
- Email template settings and sender address: https://clerk.com/docs/guides/customizing-clerk/email-sms-templates
- Development vs production instances: https://clerk.com/docs/guides/development/managing-environments
- Development email delivery limits: https://clerk.com/docs/guides/development/testing/test-emails-and-phones
- Sign-up and sign-in options: https://clerk.com/docs/guides/configure/auth-strategies/sign-up-sign-in-options

Verified findings:
- Clerk's current Hobby plan is listed as $0 with no credit card required and includes email/password, six-digit email codes, and up to 50,000 monthly retained users per app.
- Its documented custom signup flow supports password signup followed by an email verification code.
- Clerk's development instance is not suitable for production. The documentation says it has a 100-user cap, and the development email delivery limits are 100 emails/month and 50 distinct recipients/day per workspace (with additional conditions and test-address exceptions).
- Clerk's email-template settings describe the production From address in the form `<local part>@<your-domain>`. Its production setup requires associating a production domain. The user has no custom-domain DNS access, so this does not establish a viable production sender route with PyLearn branding.
- The free plan does not include removal of Clerk branding; the pricing page lists “Remove Clerk branding” as not included on Hobby. This is another mismatch if a fully PyLearn-branded auth experience is required.
- A development instance could potentially be used for a limited technical prototype, but it must not be mistaken for a public production solution. Its relaxed development configuration and email caps are not a basis for launching PyLearn signups.
- Clerk is a separate identity platform. Replacing Supabase Auth would require a deliberate identity/session architecture migration and integration with the existing Supabase RLS, user IDs, OAuth providers, progress, rewards, and backend authorization. No such migration has been designed or approved.

### Other managed-provider findings rechecked
- Supabase's current official guide says its built-in email service sends only to pre-authorized organization-team addresses, is currently limited to 2 emails/hour, and is best-effort; public arbitrary-recipient signup requires custom SMTP or a Send Email Hook backed by an email provider.
- Official reference: https://supabase.com/docs/guides/auth/auth-smtp
- Supabase email testing guide: https://supabase.com/docs/guides/auth/testing-auth-flows
- The Firebase documentation reviewed describes custom-domain sender configuration as requiring DNS ownership verification; it did not establish a suitable signup-only six-digit code flow with a provider-managed branded sender for this project.
- Firebase reference: https://firebase.google.com/docs/auth/email-custom-domain

### Decision
Clerk Hobby is **not approved or recommended as the production fix** under the current constraints. Its free six-digit code capability is real, but the development delivery limits are not production-grade, while the documented production sender setup expects a domain the user cannot manage. Migrating PyLearn's identity platform would add substantial risk without solving the confirmed sender constraint.
No currently evaluated option has established all of the required properties simultaneously:
1. Six-digit code only during new account creation.
2. Existing email/password sign-in remains unchanged.
3. Public delivery to ordinary Gmail recipients.
4. No cost or paid service.
5. No custom-domain DNS access.
6. Sender identity branded as PyLearn.
7. No risky migration away from the existing Supabase identity system.

No provider was connected; no code, Auth settings, database, Edge Function, deployment, or production resource was changed.

### Updated next move
1. Preserve the current Supabase Auth architecture and do not implement a fake/local OTP. A client-generated code is not email verification and would be insecure.
2. Do not switch to Clerk or another identity provider merely to obtain a demo code flow.
3. The remaining blocker is a real email-delivery identity. Ask the user whether they are willing to relax the **sender-branding requirement only** and receive a clearly identified provider-managed sender, if a genuinely free provider can be proven to support public Gmail delivery without DNS ownership and can integrate with Supabase Auth. Do not assume that this relaxation is acceptable.
4. If the user does not relax sender branding and no domain becomes available, document that signup OTP cannot responsibly be launched under all current constraints. Keep the existing confirmation flow; do not disable email verification or auto-confirm users.
5. Continue other independent PyLearn weaknesses while this email decision is blocked, but keep the OTP item explicitly blocked in this handover.

### Traceability update
| Task ID | Work | Branch | Planned/actual commit message | Commit SHA | Verification |
|---|---|---|---|---|---|
| EMAIL-ALT-01 | Evaluate Clerk Hobby as a no-domain managed-auth alternative | Read-only research; canonical record on `audit/reward-integrity-phase1-20261107` | `docs: evaluate managed auth email alternative without custom domain` | PENDING — this entry not yet committed | Official docs reviewed; no account or runtime test |
| EMAIL-OTP-02 | Signup-only six-digit OTP implementation | `feat/server-authoritative-rewards-20261107` | `feat(auth): add signup-only email OTP verification` | PENDING — not authorized/implemented | Blocked |
| EMAIL-TEST-03 | Signup/sign-in and Android regression | Feature preview / Pylearn-Dev only | `test(auth): verify signup OTP and existing sign-in flows` | PENDING — not run | Blocked |
| PROD-REVIEW-04 | Separate production rollout review | Production | No production commit planned | PENDING — requires separate explicit approval | Not authorized |


## Session record — relaxed signup-only OTP restriction; sender identity remains the core requirement (2026-11-09)

### User decision and clarification
- The user explicitly removed the requirement that a six-digit email verification code must be used **only during new-account registration**.
- Do not preserve signup-only as a hard constraint. The best design may use email verification codes in other appropriate verification flows too, if that is safer and clearer.
- This change does **not** mean the user has waived the sender-identity concern. The core UX problem remains: a learner who is creating a PyLearn account may see an email that appears to come from Supabase and reasonably wonder whether the message/link is genuinely from PyLearn.
- The goal is to make the verification email unmistakably recognizable as a legitimate PyLearn message. No paid option has been approved. The user has no custom-domain DNS access.
- No provider, identity migration, email configuration change, or source-code change is authorized by this clarification.

### Fresh official Supabase documentation check
Reviewed current official references:
- Custom SMTP and sender configuration: https://supabase.com/docs/guides/auth/auth-smtp
- Email template variables and OTP support: https://supabase.com/docs/guides/auth/auth-email-templates
- Auth configuration reference: https://supabase.com/docs/guides/auth/general-configuration
- Auth server configuration reference: https://supabase.github.io/auth/

Verified:
- Supabase email templates can customize the subject and message body for confirmation and other Auth email types. The template variables include `{{ .Token }}` for a six-digit OTP and `{{ .ConfirmationURL }}` for a confirmation link.
- Supabase's documented custom-SMTP configuration includes `smtp_sender_name`, which sets the sender display name (example: `PyLearn`) when using a configured SMTP provider.
- The built-in Supabase email service remains a restricted, best-effort service: only pre-authorized team addresses, currently 2 messages/hour per the current guide, and no delivery SLA. The custom-SMTP instructions are the documented route for sending to arbitrary public addresses.
- The documentation reviewed does **not** establish that changing an email template or setting the project/site name changes the From display name on the built-in Supabase sender. Templates change message content; they are not proof of a changed sender header.
- Prior Auth log inspection for the test signup showed the built-in sender address `noreply@mail.app.supabase.io`. That log proves the Auth service handed the message to its built-in mail path; it did not prove inbox delivery.
- Therefore, a branded subject/body can reduce confusion, but cannot yet be represented as a complete fix for the visible Supabase sender identity. A verified PyLearn From name/address for public recipients remains unestablished without a viable sender service.

### Updated design direction
1. Remove the signup-only restriction from the OTP design brief. Evaluate verification codes across relevant email-verification flows rather than treating registration as the only permitted use.
2. Keep the existing Supabase Auth identity system as the default architecture; do not migrate accounts or providers merely to change the email appearance.
3. Prioritize a recognizable PyLearn email subject and message body, with clear wording that the email was requested from PyLearn and a concise explanation of the action. This is a possible content-level mitigation, not a sender-header fix.
4. Continue investigating whether any genuinely free, public-recipient-compatible delivery route can set a PyLearn sender identity without user-managed DNS. Do not configure or connect a provider without approval.
5. Do not disable email confirmation or auto-confirm accounts as a workaround. Do not claim a sender-branding fix until a real received message is inspected in Gmail and its visible sender details are verified.
6. Once a viable route is established and approved, implement in the isolated development project/preview first and test on Android Chrome and Samsung Internet. Production remains untouched absent separate explicit approval.

### Current status
- Signup-only OTP limitation: **removed by user decision**.
- Sender-branding requirement: **still central and unresolved**.
- Content-level PyLearn branding in email templates: supported by Supabase documentation, but not yet implemented or tested.
- Visible From-name/address customization using built-in SMTP: **not established**.
- Custom SMTP route: still blocked on finding a genuinely free sender option compatible with public Gmail delivery and the no-custom-DNS constraint.
- No code, Auth settings, provider account, database, Edge Function, Vercel deployment, or production resource changed in this session.

### Traceability update
| Task ID | Work | Branch | Planned/actual commit message | Commit SHA | Verification |
|---|---|---|---|---|---|
| EMAIL-REQ-05 | Remove signup-only restriction from verification-code design | Canonical documentation branch | `docs: relax signup-only email verification constraint` | PENDING until commit response | User decision recorded; no implementation |
| EMAIL-BRAND-06 | Establish a recognizable PyLearn sender identity for public email | Research first; no provider change | `docs: investigate PyLearn-branded auth email sender` | PENDING — research ongoing | Official docs reviewed; actual Gmail inbox sender not yet verified |
| EMAIL-TEMPLATE-07 | Brand Supabase Auth email subject/body clearly as PyLearn | Feature branch / Pylearn-Dev only, after approval | `feat(auth): brand verification email templates` | PENDING — not implemented | Not tested |
| PROD-REVIEW-08 | Review any eventual production email change separately | Production | No production commit planned | PENDING — requires separate explicit approval | Not authorized |


## Session record — Gmail SMTP identified as a possible no-domain branded sender (2026-11-09)

### Purpose
Continue EMAIL-BRAND-06 after the user removed the signup-only OTP restriction. Investigate whether PyLearn can keep Supabase Auth while replacing the visible Supabase sender with a PyLearn display name, without a custom domain or paid email service. Research only; no mailbox or SMTP credentials were created or connected.

### Candidate: dedicated project mailbox using Gmail SMTP
Official references reviewed:
- Google Gmail SMTP settings: https://developers.google.com/workspace/gmail/imap/imap-smtp
- Google personal Gmail sending limits: https://support.google.com/mail/answer/22839
- Supabase custom SMTP setup and sender-name setting: https://supabase.com/docs/guides/auth/auth-smtp
- Supabase guidance on Google SMTP with Supabase: https://supabase.com/kb/troubleshooting/using-google-smtp-with-supabase-custom-smtp-ZZzU4Y

Verified findings:
- Google documents `smtp.gmail.com` as its outgoing SMTP server for sending mail on behalf of an authenticated Gmail user; supported ports include 465 (SSL) and 587 (STARTTLS).
- Google's documentation lists a personal Gmail sending limit of up to 500 messages/day, shared across the account's clients. This is a quota, not a deliverability guarantee or a transactional-email SLA.
- Supabase custom SMTP accepts an SMTP host/account and supports the `smtp_sender_name` setting. The official example sets this to the application's name. Thus, in principle, Supabase Auth can keep handling account verification while the outbound sender display name is set to `PyLearn`.
- A dedicated project-only Gmail mailbox could avoid exposing the user's personal mailbox and does not require PyLearn to own a custom domain. The visible From address would still be that Gmail address, while the display name could be `PyLearn`; it would not be a custom `@pylearn...` address.
- Google's SMTP service authenticates as a Gmail user. Supabase's Google SMTP troubleshooting note describes app-password authentication and account restrictions for Google Workspace; this research has not independently confirmed the exact current eligibility and setup path for a personal Gmail account in this user's circumstances.
- Supabase's current custom SMTP guide states a default low rate limit of 30 messages/hour after enabling custom SMTP (adjustable in Auth rate-limit settings). Google personal Gmail's 500/day ceiling is also relevant. Neither limit proves that Gmail will accept every application-generated message or that Gmail inbox placement will be reliable at scale.
- This route depends on the mailbox remaining secure and under project control. Its SMTP credential would be a secret stored only in Supabase's protected Auth configuration, never in frontend JavaScript, GitHub, this document, or chat.
### Assessment
This is the strongest no-custom-domain, potentially $0 candidate found so far because it may solve the actual visible-sender confusion without replacing Supabase Auth:
- Keep Supabase as the identity and verification system.
- Use a separate, project-only Gmail sender account rather than the user's personal mailbox.
- Set the Supabase custom SMTP sender display name to `PyLearn`.
- Customize the Auth email subject/body so recipients can recognize that they requested a PyLearn account verification.
- Use the Gmail address as the visible sender address; do not imply it is a PyLearn-owned domain.
- Keep verification links or OTP codes according to the final UX/security design. The user's removal of the signup-only restriction means OTP use is no longer constrained to signup alone.

Limitations and risks:
- Gmail is not a dedicated transactional email provider; delivery reputation, throttling, account restrictions, and future policy changes remain risks.
- The sender address will be a Gmail address, not a custom PyLearn domain.
- The sender mailbox must be project-specific and securely managed; do not expose a personal mailbox.
- This is a candidate, not a confirmed solution: no credentials have been entered, no custom SMTP config has been saved, and no test email has been received in Gmail.
- No account creation, provider connection, paid feature, or code/config change is authorized by this research.

### Next actions
1. Ask the user whether a separate Gmail mailbox used only for PyLearn is acceptable as the visible From address, with the display name `PyLearn`.
2. If accepted, verify the current Google account eligibility and exact authentication method without asking the user to reveal any password or app password in chat.
3. Before connecting, explain that the Gmail address itself will remain visible to recipients and that Gmail's personal sending quota is up to 500 messages/day; do not promise production-scale delivery.
4. With explicit approval, configure only Pylearn-Dev first, store credentials in protected project configuration, and send a test verification message to a synthetic/controlled Gmail recipient.
5. Inspect the actual received message's From name/address, subject, body, link destination, and Gmail spam placement. Test signup and the chosen verification flows in Android Chrome and Samsung Internet.
6. Do not change production Auth SMTP or production email templates without a separate explicit approval.

### Current status
- Signup-only OTP requirement: removed by user decision.
- Sender-branding concern: still central.
- Dedicated Gmail SMTP with `smtp_sender_name = PyLearn`: promising, not yet approved or tested.
- Existing Supabase Auth remains the recommended identity architecture.
- No mailbox, SMTP credential, provider connection, Auth setting, code, database, Edge Function, Vercel deployment, or production resource was changed.

### Traceability update
| Task ID | Work | Branch | Planned/actual commit message | Commit SHA | Verification |
|---|---|---|---|---|---|
| EMAIL-BRAND-06 | Evaluate project-only Gmail SMTP as free branded sender without custom DNS | Canonical documentation branch; read-only research | `docs: evaluate Gmail SMTP for PyLearn sender identity` | PENDING until commit response | Official docs reviewed; no account or delivery test |
| EMAIL-GMAIL-09 | Confirm whether user accepts a project-only Gmail From address | Awaiting user decision | No implementation commit planned yet | PENDING | Not authorized |
| EMAIL-SMTP-10 | Configure and test Gmail SMTP on Pylearn-Dev only | Feature/dev environment | `test(auth): validate PyLearn Gmail SMTP sender in dev` | PENDING — requires user approval | Not run |
| PROD-REVIEW-08 | Review any eventual production email change separately | Production | No production commit planned | PENDING — requires separate explicit approval | Not authorized |


## Session record — user approved dedicated Gmail sender route; implementation preparation (2026-11-09)

### User authorization and intent
The user explicitly approved the proposed arrangement:
- A separate Gmail mailbox used exclusively for PyLearn.
- Supabase Auth remains the identity and verification system.
- Supabase custom SMTP sends Auth emails through that Gmail mailbox.
- The configured sender display name should be `PyLearn`, with PyLearn-branded subject/body content.
- No custom domain or DNS ownership is required for this candidate route.
- The user reiterated that the canonical checkpoint must record not only commit/blob identifiers but also what was done, decisions, current state, and exact upcoming actions.
- The earlier signup-only OTP limitation remains removed. The email UX/verification method can be selected based on the best overall user experience and security; do not treat OTP as signup-only.

This approval authorizes proceeding with the dedicated-Gmail route as the selected development path. It does not authorize exposing credentials in chat, changing production SMTP, or merging/deploying production changes. No paid service or feature is approved.

### Current official documentation re-check
Sources reviewed in this session:
- Supabase custom SMTP: https://supabase.com/docs/guides/auth/auth-smtp
- Supabase Google SMTP troubleshooting note: https://supabase.com/kb/troubleshooting/using-google-smtp-with-supabase-custom-smtp-ZZzU4Y
- Google Gmail SMTP connection details: https://developers.google.com/workspace/gmail/imap/imap-smtp
- Google App Password help: https://support.google.com/mail/answer/185833

Findings:
1. Supabase custom SMTP accepts SMTP host, port, username, password, From address, and sender display name. Its documented configuration explicitly includes `smtp_sender_name`; setting this to `PyLearn` is the intended branding control.
2. Supabase's built-in sender is still restricted to pre-authorized organization-team addresses, currently limited to 2 emails/hour, and best-effort. Custom SMTP is required for public recipients.
3. Google's official SMTP documentation lists `smtp.gmail.com` on port 465 (implicit TLS) and port 587 (STARTTLS). It documents SMTP authentication and OAuth 2.0 XOAUTH2 support.
4. Google's official help says App Passwords require 2-Step Verification. It warns that App Passwords are not recommended where Sign in with Google/OAuth is supported, and they may be unavailable for accounts using security-key-only 2SV, work/school/organization accounts, or Advanced Protection. Google revokes App Passwords when the account password is changed.
5. Supabase's SMTP configuration exposes a username/password credential pair; the current official Supabase Google SMTP troubleshooting note describes App Password use in its tested Google Workspace scenario and says the sender address and SMTP username must match the Workspace admin account. This note does not prove that every personal Gmail account will be eligible or accepted. Personal Gmail eligibility and successful Supabase SMTP authentication must be validated with the actual dedicated mailbox before claiming success.
6. Google's official SMTP documentation states a personal Gmail account has a maximum of 500 messages/day (rolling 24-hour sending limits, shared across clients). This is a hard platform limit, not an SLA, not a guaranteed deliverability rate, and not a promise that Gmail will permit a newly created mailbox to send that volume.
7. The From address remains the dedicated Gmail address. The display name can be `PyLearn`; do not claim that the underlying sender address is a PyLearn custom-domain address.
8. Supabase's custom SMTP guide applies a default 30-messages/hour rate limit after custom SMTP is enabled. Do not raise this limit without evidence and separate review.

### Security and implementation boundaries
- Never ask the user to paste the Gmail password or App Password into chat, a GitHub file, source code, or this checkpoint.
- The mailbox must be dedicated to PyLearn, not the user's personal inbox.
- Any App Password, if Google offers it for the dedicated account and the chosen SMTP authentication method, must be entered only into Supabase's protected SMTP password field. Do not store it in the frontend, repository, issue comments, project documentation, logs, or screenshots.
- Prefer the least-privileged supported connection. Google's official docs support OAuth 2.0 for SMTP, but current Supabase SMTP settings use username/password fields; confirm the practical authentication method before configuring.
- If App Passwords are unavailable or Google rejects the connection, stop and reassess. Do not weaken Google account security or bypass eligibility restrictions.
- Configure and test only Pylearn-Dev first. Production project `vzgbxoxscmlmacxciwze` remains untouched.
- Do not disable email confirmation or set auto-confirm true.
- No paid provider, plan, domain, or feature may be introduced without new explicit user approval.

### Work performed in this session
- Re-fetched the latest canonical document before continuing; starting blob SHA was `efd53454d930d598ed2b30ace135ed50822a0470`.
- Recorded the user's explicit approval of the dedicated Gmail sender route.
- Rechecked current official Google and Supabase SMTP/App Password documentation.
- Confirmed the Supabase integration parameters and the Google SMTP ports, account security prerequisites, App Password caveats, and personal Gmail sending ceiling.
- No Gmail mailbox was created or modified.
- No Google security settings or App Passwords were created.
- No Supabase SMTP settings were changed.
- No source code, templates, database, Edge Function, Vercel deployment, production resource, or user account was changed.
- No delivery test has yet been performed. The sender branding and inbox delivery remain unverified.

### Exact next actions
1. The user creates a separate Gmail mailbox dedicated to PyLearn. The user should choose and retain its recovery methods securely; do not send passwords or recovery codes in chat.
2. The user reports only the new mailbox's email address (not its password or any generated App Password) so the sender identity can be documented without exposing credentials.
3. Check whether the new account offers a supported secure SMTP authentication method compatible with Supabase. If relying on App Passwords, Google requires 2-Step Verification and may withhold the feature for some account types/configurations. Do not proceed if the account does not offer it.
4. Prepare the exact Pylearn-Dev SMTP values: host `smtp.gmail.com`; choose port 587 with STARTTLS or 465 with implicit TLS as supported by the Supabase settings; SMTP username and From email are the dedicated Gmail address; sender display name `PyLearn`; SMTP password only entered in the protected Supabase field. Keep the existing email-confirmation protection enabled.
5. Because the available Supabase integration tools do not expose an Auth SMTP configuration setter, the user may need to enter the credential directly in the Pylearn-Dev Supabase Dashboard's Authentication SMTP settings. Guide the user through the UI without asking them to reveal the secret.
6. After the user saves settings, inspect Pylearn-Dev Auth logs and run a controlled test to a Gmail inbox. Verify the actual visible From display name and address, subject, body, verification action/link destination, inbox/spam placement, and whether the message arrives. Do not count an API HTTP 200 alone as delivery proof.
7. Only after the dev test passes, decide the email verification UX and prepare a preview implementation. Test signup, ordinary existing-user sign-in, password recovery/email change where relevant, resend/expiry/error behavior, Android Chrome, and Samsung Internet.
8. Production SMTP/template changes require a separate explicit approval after review. No production merge/deployment is currently authorized.

### Current status
- Dedicated Gmail sender route: **approved by user; preparation in progress**.
- Gmail mailbox: **not yet created/identified**.
- SMTP credentials: **not generated or shared**.
- Pylearn-Dev custom SMTP: **not configured**.
- Actual PyLearn From-name display and Gmail delivery: **not tested**.
- OTP design: **not constrained to signup-only**; final verification UX remains to be selected after sender delivery is proven.
- Production: **unchanged and not authorized for modification**.

### Traceability table
| Task ID | Work | Branch/environment | Planned/actual commit message | Commit SHA | Verification status |
|---|---|---|---|---|---|
| EMAIL-GMAIL-09 | Record user approval for dedicated PyLearn Gmail sender | Canonical doc branch `audit/reward-integrity-phase1-20261107` | `docs: record approval for dedicated PyLearn Gmail sender` | PENDING until commit response | User approval explicit; saved-content verification pending |
| EMAIL-GMAIL-11 | Create/identify dedicated mailbox and confirm supported authentication | User-controlled Google account | No Git commit; mailbox setup is external | PENDING | Not yet done |
| EMAIL-SMTP-10 | Configure custom SMTP in Pylearn-Dev and verify a real received email | Pylearn-Dev `rhtfripfqwccbhcwgoxy` only | `test(auth): validate PyLearn Gmail SMTP sender in dev` | PENDING — not configured/tested | Awaiting mailbox and protected credential entry |
| EMAIL-TEMPLATE-07 | Prepare branded Auth email templates and verification UX | Feature branch / Pylearn-Dev preview only | `feat(auth): brand verification email templates` | PENDING — not implemented | Awaiting successful delivery test and design review |
| PROD-REVIEW-08 | Separate production email review and rollout | Production | No production commit planned | PENDING — requires separate explicit approval | Not authorized |


## Session record — dedicated PyLearn Gmail App Password created; dev SMTP configuration next (2026-11-09)

### User-reported progress
- The user reports that the dedicated Gmail mailbox has been created and that Google allowed them to generate an App Password.
- The user was instructed to label the App Password `PyLearn SMTP`; this is only Google's local label and does not set the visible sender name.
- The user has not shared the Gmail password or App Password in chat. **Do not request either secret.**
- The exact mailbox address has not yet been provided, so the sender address is not yet recorded.
- This is user-reported account setup; the mailbox and App Password have not been independently inspected. No SMTP connection or email delivery has been verified.

### Current implementation boundary
- Next configuration target remains the Free Supabase development project `Pylearn-Dev`, ref `rhtfripfqwccbhcwgoxy`.
- Production project `vzgbxoxscmlmacxciwze` must remain untouched.
- The App Password must be entered directly by the user into the protected SMTP password field in the Pylearn-Dev Supabase Dashboard only. Never place it in chat, GitHub, source code, this document, screenshots, or logs.
- Keep email confirmation enabled; do not enable auto-confirm.
- Expected SMTP identity values, pending dashboard verification:
  - Host: `smtp.gmail.com`
  - Port: `587` with STARTTLS, or `465` with implicit TLS if the dashboard offers that mode.
  - SMTP username: the dedicated Gmail address.
  - Sender/from email: the same dedicated Gmail address.
  - Sender display name: `PyLearn`.
  - SMTP password: App Password entered privately by the user in the protected Supabase field.
- Supabase integration tools available in this workflow do not expose an Auth SMTP configuration setter, so the user must perform the secret entry in the dashboard UI.

### Exact next actions
1. Ask the user for the new Gmail address only; never ask for the password or App Password.
2. Guide the user to open Supabase Dashboard and select **Pylearn-Dev** (verify project ref `rhtfripfqwccbhcwgoxy`, not production).
3. Open **Authentication → SMTP Settings** (dashboard labels may vary slightly), enable custom SMTP, and enter the host, port/security mode, username, sender email, sender name, and App Password privately.
4. Save settings in Pylearn-Dev only. Do not change email-confirmation/auto-confirm behavior or production settings.5. Run a controlled test signup to an inbox the user controls, then inspect Auth logs and the actual received message. Verify delivery, visible From name/address, subject/body, verification action/link destination, and inbox/spam placement. A successful API response alone is not delivery proof.
6. If authentication fails, stop and inspect the non-secret error details; do not ask the user to paste the App Password or weaken Google account security.
7. Only after real delivery is verified, proceed to branded email templates and feature-branch/preview UX. Production changes require separate explicit approval.

### Current status
- Dedicated Gmail mailbox: **created according to user report; address not yet supplied**.
- Google App Password: **created according to user report; secret remains private**.
- Pylearn-Dev SMTP: **not configured**.
- Actual SMTP authentication and message delivery: **not tested**.
- PyLearn visible sender branding: **not verified**.
- Production: **unchanged; no production authorization**.
- Cost: **no paid option introduced or approved**.

### Traceability
| Task ID | Work | Branch/environment | Commit message | Commit SHA | Verification |
|---|---|---|---|---|---|
| EMAIL-GMAIL-11 | Record user-reported dedicated mailbox and App Password creation without recording secrets | Canonical doc branch `audit/reward-integrity-phase1-20261107` | `docs: record PyLearn Gmail App Password setup progress` | PENDING until commit response | User report only; no secret received or inspected |
| EMAIL-SMTP-10 | Configure Gmail custom SMTP and test real delivery | Pylearn-Dev only | `test(auth): validate PyLearn Gmail SMTP sender in dev` | PENDING — not started | Awaiting mailbox address and private dashboard configuration |
| EMAIL-TEMPLATE-07 | Brand Auth templates and verification UX after delivery test | Feature branch / Pylearn-Dev preview | `feat(auth): brand verification email templates` | PENDING — not started | Not tested |
| PROD-REVIEW-08 | Review production SMTP/template rollout separately | Production | No production commit planned | PENDING — separate explicit approval required | Not authorized |

## Session record — Supabase SMTP settings navigation issue and updated dashboard path (2026-11-09)

### User-reported blocker
- The user reports they could not find the SMTP settings option in the Supabase Dashboard while attempting to configure the approved dedicated Gmail sender.
- No SMTP values have been entered and no settings have been saved.
- No App Password or Gmail password was shared in chat.
- The user explicitly reiterated that the step-by-step assistance and important PyLearn-relevant progress must also be recorded in this same canonical document, not merely the final commits/blob identifiers.

### Updated official navigation research
- Rechecked the current Supabase official custom SMTP guide: https://supabase.com/docs/guides/auth/auth-smtp (updated 2026-10-31).
- Current guidance says to open the project's Authentication settings page to enable and configure custom SMTP.
- Current dashboard navigation is described by supporting references as: open the project; select Authentication in the left sidebar; open Emails (under Notifications in the newer sidebar); then select the SMTP Settings tab. If the page opens on Templates, look for the SMTP Settings tab or a Set up SMTP action.
- Supabase production checklist also names the location as Authentication → Emails → SMTP Settings.
- Dashboard wording/layout may vary; this is navigation guidance, not confirmation that the user has reached the right screen.

### Safe next-step instructions
1. Confirm the selected project is Pylearn-Dev, project ref rhtfripfqwccbhcwgoxy. Do not enter anything in production project vzgbxoxscmlmacxciwze.
2. In the left sidebar, expand Authentication if collapsed.
3. Look for Emails under the Authentication/Notifications group. Do not confuse it with Sign In / Providers or URL Configuration.
4. Open Emails, then select SMTP Settings. If the page opens on Templates, look for a nearby SMTP Settings tab or Set up SMTP action.
5. If using a narrow mobile browser layout and the menu is not visible, expand the sidebar using its menu icon. A desktop-site view may help if the dashboard is hiding navigation.
6. Before entering credentials, confirm the page title/tab and selected project. The App Password must be typed directly by the user into the protected password field and must never be shared in chat or recorded in this document.
7. If the SMTP tab still cannot be found, ask for a screenshot with sensitive data and account details hidden; do not proceed by guessing or changing another setting.

### Configuration status and boundaries
- Dedicated Gmail mailbox: user reports it has been created; address not yet supplied.
- Google App Password: user reports it has been generated; secret remains private.
- Pylearn-Dev SMTP: NOT CONFIGURED.
- SMTP delivery test: NOT RUN.
- Sender display name PyLearn: NOT configured or verified.
- Email confirmation remains enabled; do not switch on auto-confirm.
- No paid option introduced or approved.
- Production remains untouched; no production change authorized.

### Traceability
| Task ID | Work | Branch/environment | Commit message | Commit SHA | Verification |
|---|---|---|---|---|---|
| EMAIL-SMTP-12 | Record dashboard navigation blocker and current Supabase SMTP settings path | Canonical documentation branch audit/reward-integrity-phase1-20261107 | docs: record Supabase SMTP settings navigation guidance | PENDING until commit response | User-reported navigation blocker; official docs checked; no config changed |
| EMAIL-SMTP-10 | Configure Gmail custom SMTP and test real delivery | Pylearn-Dev only | test(auth): validate PyLearn Gmail SMTP sender in dev | PENDING — not started | Awaiting correct dashboard page and sender address |
| EMAIL-TEMPLATE-07 | Brand Auth templates and verification UX after delivery test | Feature branch / Pylearn-Dev preview | feat(auth): brand verification email templates | PENDING — not started | Not tested |
| PROD-REVIEW-08 | Review production SMTP/template rollout separately | Production | No production commit planned | PENDING — separate explicit approval required | Not authorized |


## Session record — mandatory per-conversation checkpoint rule reaffirmed; Gmail SMTP field-by-field guidance (2026-11-09)

### User's continuity instruction reaffirmed
The user explicitly restated that **every conversation and every change**, including seemingly minor or non-substantive exchanges, must be recorded in this canonical file: `docs/PYLEARN_WEAKNESSES_UPDATED.md`. The record must be detailed, organized, and include:
- What the user and assistant discussed and did.
- Actions/attempts made, including unsuccessful attempts and blockers.
- Decisions, approvals, constraints, and reasons.
- What changed and what did not change.
- Exact next actions and outstanding questions.
- Git commit SHA and file blob SHA after every document update, with the saved content fetched back from GitHub for verification.

This is a user-mandated operating rule. Do not treat a conversational response as exempt. At the end of each interaction/change, append a concise but sufficiently detailed session record, commit it to the canonical audit branch, then re-fetch the file and verify the saved record and report the resulting commit/blob identifiers. If a GitHub write or verification cannot be completed, state that plainly; never imply the checkpoint was saved.

### Current SMTP dashboard state — user report
- The user has now located the SMTP settings page.
- The user reports entering the dedicated PyLearn Gmail address in the sender email/from-address field.
- The port displayed by the dashboard is currently `465`.
- The user is asking what to enter for Sender name, Host, SMTP username, and Password, and whether port 465 should be retained or changed.
- No save has yet been reported. No SMTP connection test or actual email delivery has been performed.
- The exact dedicated Gmail address has not been supplied in chat and is not needed to give the field instructions. Never request the password or App Password in chat.

### Field-by-field instructions provided
For **Pylearn-Dev only** (project ref `rhtfripfqwccbhcwgoxy`; do not select production project `vzgbxoxscmlmacxciwze`):
- **Sender email / From email:** the dedicated PyLearn Gmail address the user already entered. It must be the same Gmail account used as the SMTP username.
- **Sender name:** `PyLearn` (display name only; do not enter the email address here).
- **SMTP host:** `smtp.gmail.com`.
- **Port:** retain `465` if the dashboard's connection/security mode uses SSL or implicit TLS for that port. Gmail supports port 465 with implicit TLS. Do not combine port 465 with STARTTLS. If the UI explicitly requires STARTTLS instead, use port `587` with STARTTLS. Since the user's dashboard already shows 465, the straightforward instruction is to leave 465 when the corresponding SSL/TLS mode is selected/supported.
- **SMTP username:** the full dedicated PyLearn Gmail address, exactly matching Sender email / From email.
- **SMTP password:** the Google App Password created for this dedicated Gmail mailbox. Enter it directly into the protected Supabase SMTP password field only. Do not paste it into ChatGPT, GitHub, source code, this handover, screenshots, logs, or any other exposed location. If Google displays the App Password in grouped characters, enter the value as Google provides it; the password is not the ordinary Gmail login password.
- Keep email confirmation enabled. Do not enable auto-confirm or change unrelated Auth settings.
- Save only after confirming the selected project is Pylearn-Dev and all fields are correct.

### Security, cost, and production boundaries
- The user previously reported successfully creating the dedicated Gmail mailbox and Google App Password. These are user-reported facts; credentials have not been inspected.
- No paid option is approved.
- No production SMTP settings may be changed. Production remains untouched and requires separate explicit approval for any later rollout.
- Never record the App Password itself. Only record that the user entered it privately if they report doing so.

### Exact next actions
1. User enters Sender name `PyLearn`, Host `smtp.gmail.com`, keeps port `465` with SSL/implicit TLS, enters the full dedicated Gmail address as SMTP username, and enters the App Password privately in the password field. Sender email remains the same dedicated Gmail address already entered.
2. User confirms that the selected project is Pylearn-Dev (`rhtfripfqwccbhcwgoxy`), then saves the custom SMTP settings.
3. After saving, report the non-secret status/error only; do not share credentials. If the dashboard reports an error, inspect it before making speculative changes.4. Run a controlled verification email test to an inbox the user controls. Inspect Supabase Auth logs and the actual received email. Verify delivery, visible From name/address, subject/body, verification action/link destination, and inbox/spam placement. A successful API response alone is not proof of delivery.
5. Only after successful real delivery, proceed to email template/verification UX work on a feature branch and preview. Android Chrome and Samsung Internet regression remains required.
6. Production changes remain separately gated by explicit approval.

### Work performed in this interaction
- Reaffirmed the user's requirement that every conversation/change be documented in this canonical handover, including minor exchanges, attempts, failures, decisions, next steps, and exact Git identifiers.
- Recovered the current canonical file and confirmed the last known blob SHA before this update: `e139014be12a770cca2cd39709d2ca8cf9d4ff40`.
- Responded to the user's SMTP field questions with the field values and the port 465 vs 587 TLS distinction above.
- No SMTP setting was saved or tested by the assistant. No Supabase project, Gmail account, code, database, Vercel deployment, or production resource was changed in this interaction.
- The next operation is user-side entry/save in the Pylearn-Dev dashboard; the actual SMTP result is not yet known.

### Traceability
| Task ID | Work | Branch/environment | Commit message | Commit SHA | Blob SHA / verification |
|---|---|---|---|---|---|
| DOC-CONTINUITY-13 | Record reaffirmed every-conversation checkpoint rule and current SMTP field instructions | `audit/reward-integrity-phase1-20261107` | `docs: record SMTP field guidance and strict continuity rule` | `4bb28fdd1e73c38b986dd4dbf1cce8e4b8416bca` | New file blob: `772a35a8d6193b23e45381ee8435c46df353e99e`; re-fetched from GitHub and verified the new section and SMTP instructions are present |
| EMAIL-SMTP-10 | Configure Gmail SMTP and test real delivery | Pylearn-Dev `rhtfripfqwccbhcwgoxy` only | `test(auth): validate PyLearn Gmail SMTP sender in dev` | PENDING — user must save settings first | Not configured/tested |
| EMAIL-TEMPLATE-07 | Brand Auth templates and verification UX after delivery is proven | Feature branch / Pylearn-Dev preview only | `feat(auth): brand verification email templates` | PENDING — not started | Not tested |
| PROD-REVIEW-08 | Review any production SMTP/template rollout separately | Production | No production commit planned | PENDING — separate explicit approval required | Not authorized |



## Session record — Gmail SMTP settings accepted by Supabase; delivery verification pending (2026-11-09)

### User-reported result
- The user reports that after entering the dedicated PyLearn Gmail SMTP settings in the Supabase dashboard, Supabase accepted the changes and displayed a successful update confirmation.
- This is evidence that the dashboard saved the SMTP configuration, but it is not evidence that Gmail authentication, outbound delivery, sender identity, verification-link generation, or inbox receipt have been tested.

### Current configuration context
- Target environment: **Pylearn-Dev** (Supabase project ref `rhtfripfqwccbhcwgoxy`).
- Production project `vzgbxoxscmlmacxciwze` remains untouched; no production change is authorized by this step.
- SMTP values previously guided: sender name `PyLearn`; sender email = dedicated PyLearn Gmail address; host `smtp.gmail.com`; port `465` with implicit SSL/TLS (or port `587` only if explicitly configured for STARTTLS); username = full dedicated Gmail address; password = Google App Password entered privately in Supabase.
- No Gmail address or App Password was shared in chat or recorded in this document. Never request or store the App Password.

### Verification status
- Supabase dashboard save: **user-reported successful**.
- Actual test verification email sent: **not yet performed**.
- Inbox/spam receipt: **not yet verified**.
- Sender display name/address: **not yet verified from a received message**.
- Verification URL destination and confirmation flow: **not yet verified**.
- SMTP/Auth logs: **not yet inspected**.
- No code, database schema, Auth provider, email template, or production settings were changed in this step.

### Next actions
1. Run a controlled sign-up test in the Pylearn-Dev preview using an email inbox the user controls. Do not ask the user to disclose the mailbox address in chat; they can enter it directly into the preview.
2. Confirm whether the app reports that a confirmation email was sent and whether the message arrives in Inbox or Spam.
3. Inspect the received message's sender display name/address, content, and verification-link destination without sharing private tokens or full personal URLs in chat.
4. Review Supabase Auth logs for SMTP errors if delivery fails or is delayed. Do not infer successful delivery from the dashboard save or API response alone.
5. Only after this test passes, proceed to email-template UX review on a preview branch and test on Android Chrome and Samsung Internet.
6. Keep all work on Pylearn-Dev/preview. Do not modify production without explicit user approval.

### Interaction traceability
- This record documents the user's report that Supabase accepted and successfully updated the SMTP settings, the distinction between configuration-save success and delivery verification, and the next safe test sequence.
- Previous checkpoint commit: `5495dd1682a88f7d5ddb7d7290089e44b7170852`.
- Previous checkpoint blob: `ee1bea661b6b3d49fe9511cacf4444d2155bb904`.
- Current record's resulting commit/blob are recorded in the next checkpoint after GitHub returns them and the updated file is re-fetched.


## Session record — Gmail profile-logo guidance and recovery of the earlier delayed signup-email test (2026-11-09)

### User's two questions
1. Whether the dedicated PyLearn Gmail account's profile should use the PyLearn logo.
2. Whether the prior signup attempt and delayed/missing confirmation email (user reports waiting approximately 10–20 minutes) were already recorded in this canonical document.

### Recovered earlier evidence from this document
The earlier investigation is recorded in the preceding session notes (around the reward-integrity / email-delivery investigation):
- The feature-preview signup source was inspected and used `supabaseClient.auth.signUp(...)` with an email redirect URL. If no immediate session existed, the UI instructed the user to check email for a confirmation link. The inspected excerpt did not contain a six-digit OTP entry UI or signup `verifyOtp` handler.
- For the earlier failed registration, Pylearn-Dev Auth logs showed:
  - `user_confirmation_requested` at `2026-11-09T16:38:24Z`.
  - A `mail.send` event for mail type `confirmation` at `2026-11-09T16:38:25Z`, using Supabase's default sender `noreply@mail.app.supabase.io`.
  - Signup API request completed with HTTP 200 from the PyLearn feature-preview alias.
- These events prove that Auth requested and attempted to send a confirmation message through the built-in mail path. They do **not** prove delivery to the recipient's mail server or arrival in Inbox/Spam.
- The earlier log review raised a possible recipient-address typo: the domain appeared as `gmile.com`. The full address was deliberately not copied here. This was a suspicion to verify privately, not a confirmed cause.
- The user now clarifies that they waited approximately 10–20 minutes and still did not receive the email. This wait duration is a user report; it was not previously captured explicitly in the earlier log summary.
- The earlier attempt occurred before the custom Gmail SMTP configuration was saved. The current successful SMTP dashboard update is a separate, newer state and has not yet had a real delivery test.

### Guidance — dedicated Gmail account profile branding
- Recommended: set the dedicated PyLearn Gmail account's Google Account profile name to `PyLearn` and use the official PyLearn logo as its profile photo, provided the user has the logo asset and rights to use it.
- This is optional supporting branding only. It does **not** configure SMTP, change the SMTP From header, or guarantee that every recipient's Gmail app will display the profile image. Display can depend on Google account identity/contact handling and recipient UI.
- The authoritative sender display name for the Supabase Auth email remains the SMTP Sender name configured in Supabase as `PyLearn`; the From email remains the dedicated Gmail address. The actual received email must be inspected to verify both.
- Do not add unrelated personal details to the dedicated account profile. Do not publish credentials or expose the Google App Password.

### Decision / next action
- Do not repeat the same registration test blindly before acknowledging the earlier failed attempt.
- For the next controlled test after the user is ready, first ensure privately that the recipient address is spelled correctly (especially the domain); do not ask the user to disclose the full address in chat.
- Then test one fresh signup against Pylearn-Dev after the custom SMTP save. Record the exact test time and whether the app reports a confirmation message. Check Inbox and Spam. If no email arrives, inspect the new Auth logs for the recipient domain and SMTP failure details before another attempt.
- Do not infer that the earlier missing message was caused by SMTP configuration alone; the suspected address typo must also be ruled out.
- Production remains untouched. No code, Auth template, SMTP setting, account profile, database, or deployment was changed in this conversation.

### Traceability
- Previous checkpoint commit: `a7f30de324089560e98eb1efebe494f6cb3b0690`.
- Previous checkpoint blob: `9cb143ab80fd11f4c69b94192f08f0673b2e8cbc`.
- Current record's commit/blob are recorded in the next verified checkpoint; this record does not claim an unreturned SHA.


## Session record — correct recipient spelling confirmed; likely default-SMTP issue and preview prepared (2026-11-09)

### User clarification
- The user confirms they tried the recipient address with the spelling corrected and the confirmation email still did not arrive.
- This weakens the earlier suspected typo explanation. The possible typo noted in the prior log review remains an unverified historical observation and must not be treated as the cause.
- The user asked for a likely cause to be fixed if identifiable, followed by a preview for testing; otherwise, prepare the preview regardless.

### Evidence-based diagnosis
- Earlier Pylearn-Dev Auth logs showed a confirmation mail-send event at 2026-11-09T16:38:25Z using Supabase's default sender noreply@mail.app.supabase.io after a signup request returned HTTP 200. This proves an Auth send attempt, not delivery to the recipient server or inbox.
- The user subsequently reported that custom Gmail SMTP settings were successfully saved in Pylearn-Dev. These settings are intended to replace the default Supabase mail path for Auth messages.
- The leading hypothesis for the earlier missing email is the default Supabase SMTP service's restricted/testing-oriented delivery behavior and/or low sending limits, rather than recipient spelling. This is a likely diagnosis, not proven root cause: the old logs do not show recipient-server acceptance, and no fresh message has yet been tested through the newly saved Gmail SMTP configuration.
- The user-side SMTP save is the corrective configuration step already completed. No further speculative SMTP changes are justified before one controlled test.
- Do not claim the issue is fixed until a new confirmation message is actually received and its sender and confirmation link are checked.

### Preview deployment prepared
- Retrieved the latest Vercel deployment for project pylearn and verified it is READY.
- Deployment ID: dpl_J94TfC5k1jD1pUiUont4XwhUA1Gv.
- Deployment URL: https://pylearn-k3ljdpk1i-yabu528s-projects.vercel.app
- Branch: audit/reward-integrity-phase1-20261107.
- Deployed commit: bd9bdd6169b4b235d9e21a5d7c3f723104960399.
- The deployment is a Vercel Preview deployment sourced from Git; production was not changed.
- The deployed commit contains the documentation checkpoint, not an application-code change. The signup UI/source remains unchanged. This preview test validates the newly saved Pylearn-Dev custom SMTP configuration against the existing signup flow.
- The exact deployment URL and branch/commit metadata were fetched from Vercel; this is not a guessed preview alias.

### Testing instructions and boundaries
1. Open the verified preview URL above.
2. Use the normal account-creation flow and enter an inbox you control. Keep the full address private; do not paste it into chat.
3. Submit only one controlled signup attempt. Note the local time and exact on-screen result.
4. Check Inbox, Spam, and All Mail. Verify whether the message arrives, whether the From name/address are PyLearn and the dedicated Gmail sender, and whether the confirmation link returns to the intended PyLearn preview/redirect destination.
5. If it does not arrive, stop before repeated retries. Inspect fresh Pylearn-Dev Auth logs and SMTP error details to distinguish SMTP authentication/connection rejection, provider throttling, recipient rejection, or redirect/template issues.
6. Do not change production Supabase settings or deploy to production. No paid option is approved. Never share the Gmail App Password or confirmation token.

### What changed / what did not
- New user evidence recorded: correct recipient spelling was tried, but no email arrived.
- Diagnosis updated: prior typo suspicion downgraded; default Supabase SMTP delivery restrictions are now the leading hypothesis, pending a real test after custom SMTP save.
- The user had saved custom Gmail SMTP in Pylearn-Dev before this interaction; the assistant made no new SMTP change.
- A READY Vercel preview was retrieved and verified.
- No application source code, Supabase Auth template, database, environment variable, Gmail account, production setting, or production deployment was changed in this interaction.
- No email delivery success is claimed.

### Traceability
| Task ID | Work | Branch/environment | Commit / deployment | Verification |
|---|---|---|---|---|
| EMAIL-SMTP-14 | Reassess missing confirmation email after correct spelling confirmation | Pylearn-Dev only | No Supabase write | Prior default sender event plus user-reported custom SMTP save; fresh delivery pending |
| EMAIL-PREVIEW-09 | Prepare signup test preview | audit/reward-integrity-phase1-20261107 / Vercel Preview | Deployment dpl_J94TfC5k1jD1pUiUont4XwhUA1Gv; commit bd9bdd6169b4b235d9e21a5d7c3f723104960399 | Vercel returned READY and exact URL/branch/commit |
| EMAIL-TEMPLATE-07 | Review email template/verification UX after SMTP delivery is verified | Feature branch / Pylearn-Dev preview | Not started | Waiting for real message receipt |
| PROD-REVIEW-08 | Any production SMTP/template rollout | Production | Not authorized | Requires separate explicit approval |

### Final preview deployment after the verified documentation checkpoint
- Vercel deployment ID: dpl_6WFYXpqbyh7PEX3Jjoop3PWffeoi.
- Preview URL: https://pylearn-iznx0ygg6-yabu528s-projects.vercel.app.
- Status: READY, confirmed by a second Vercel deployment-list read.
- Branch: audit/reward-integrity-phase1-20261107; deployed commit: dd50310ca459decdb5e39e4a658440dd08a04ced.
- This deployment contains the final documentation-only checkpoint; application code is unchanged.

### Canonical-document checkpoint
- Previous fetched blob SHA before this update: d4fdb93d4fe690070a6cdf1749a11aa698f7e244.

- Verified checkpoint commit SHA: 9a9a4854c45bb8470976a880a642a97f16f46022.
- Verified checkpoint blob SHA: 143c61aa2917782670ffa29c516faf4e04f780b1 (re-fetched from GitHub and matched the update response).


## Session record — signup-email failure traced to preview using production Supabase; preview routing corrected (2026-11-09)

### User report
- The user reports that they waited approximately 30 minutes after the latest preview signup attempt and received no confirmation email, including no message in Spam.
- The user was understandably frustrated by the wasted testing time and asked for the issue to be fixed and all progress saved.
- Do not ask the user to repeat another signup until the environment-routing correction is deployed and the recipient address has been privately checked.

### Root cause found from direct log and source inspection
- The last preview signup attempt did **not** use Pylearn-Dev. The root `index.html` loads root `script.js`; the script hard-coded the **production** Supabase URL `https://vzgbxoxscmlmacxciwze.supabase.co` and production publishable key.
- The latest production Auth log contains a `mail.send` confirmation event at `2026-11-09T18:51:28Z`, using Supabase's default sender `noreply@mail.app.supabase.io`. The corresponding request referer was the production GitHub Pages site. This confirms the test was routed to production, not the dev project where the user had saved Gmail SMTP.
- Pylearn-Dev logs show an Auth configuration reload at `2026-11-09T18:38:22Z`. The reload reported the email limiter changing from `2/1h` to `30`, consistent with custom SMTP being enabled. This is strong corroboration that the user's custom SMTP save was applied to Dev, but no signup/mail-send event occurred in Dev after that reload during the failed test window.
- Therefore the previous claim that the preview test validated the Dev SMTP setup was incorrect. The preview deployment itself was ready, but its frontend still targeted production Supabase. This was the primary configuration mistake.
- A second independent issue appears in the latest production Auth log: the recorded recipient domain is `gmile.com`, not `gmail.com`. The full email address is intentionally not recorded here. If the user intended to use a Gmail inbox, this domain spelling would also prevent delivery to that inbox. Do not assume this was the user's intended address; ask them to check it privately before the next test.
- These two facts explain why the previous test could not validate the saved Gmail SMTP configuration: it went to production's default sender, and the logged recipient domain also appears mistyped.

### Code correction applied on the feature/audit branch
- Updated root `script.js` and `preview/script.js`.
- Both scripts now detect a Vercel preview host using `window.location.hostname.endsWith(".vercel.app")`.
- On Vercel preview hosts, the client now uses the Pylearn-Dev project URL `https://rhtfripfqwccbhcwgoxy.supabase.co` and its public publishable key.
- On the canonical production site, the client continues to use the existing production project URL `https://vzgbxoxscmlmacxciwze.supabase.co` and production publishable key.
- Signup confirmation redirect is now derived from the current page origin and path (`window.location.origin + window.location.pathname`) so a Dev signup returns to the same preview host instead of redirecting to the production GitHub Pages app.
- This is an environment-isolation fix. No production Supabase settings, credentials, Auth templates, database, or production deployment were changed.
- Public publishable keys are used only in the browser as intended; no service-role key, SMTP password, Gmail App Password, or other secret was added to source control.

### Verification performed
- Re-fetched both changed GitHub files after writing them and confirmed the preview selector, Dev URL, and dynamic signup redirect are present.
- Root `index.html` was inspected and confirmed to load root `script.js`, proving the root script was the one used by the Vercel preview page.
- Fetched the deployed preview's actual `/script.js` and confirmed the served asset contains the Dev URL, production URL, preview switch, and dynamic signup redirect.
- Vercel deployment is READY:
  - Deployment ID: `dpl_EgFvgJY9VRdifuq22admXCuu2v4H`
  - Preview URL: `https://pylearn-1i82hcrkx-yabu528s-projects.vercel.app`
  - Stable branch alias returned by Vercel: `https://pylearn-git-audit-reward-integrity-pha-4fbac1-yabu528s-projects.vercel.app`
  - Branch: `audit/reward-integrity-phase1-20261107`
  - Deployed commit: `1bd3b06cb7a9fd41511cce27ec97393be774f21e`
- The Dev project is ACTIVE_HEALTHY. Dev log reload evidence is consistent with custom SMTP activation.
- No post-fix signup has been submitted yet. Email delivery is not yet verified, and the issue must not be described as fully resolved until a message arrives and its confirmation link is tested.

### Required next test — avoid another wasted wait
1. Before submitting, privately check that the recipient address entered into the preview has the intended domain. If it is a Gmail inbox, confirm the domain is exactly `gmail.com`; do not share the full address in chat.
2. Add the stable preview alias above to Pylearn-Dev Authentication > URL Configuration > Redirect URLs if it is not already allowed. This ensures the dynamic confirmation redirect can return to the Dev preview. Do not add a broad wildcard unless the user explicitly chooses that trade-off.
3. Open the stable preview alias above and make one signup attempt only.
4. Immediately after submission, inspect Pylearn-Dev Auth logs for a new `user_confirmation_requested` and `mail.send` event. The sender should no longer be `noreply@mail.app.supabase.io`; it should reflect the configured dedicated Gmail SMTP sender. If no Dev event appears, stop and diagnose before asking the user to wait.
5. If a Dev mail event appears but no message arrives, inspect the fresh SMTP/Auth error logs before another attempt. Do not repeat a 30-minute wait without first confirming the request reached Dev and SMTP accepted it.
6. After receipt, verify sender identity, Inbox/Spam placement, confirmation link, and return to the same preview host.
7. Production remains strictly untouched; any production SMTP change requires separate explicit approval. No paid option is approved.

### What changed / what did not
- Corrected the frontend environment selection so Vercel previews use Pylearn-Dev while the canonical GitHub Pages site continues using production.
- Corrected signup redirect handling so the confirmation flow targets the same preview origin.
- Recorded the production log's recipient-domain discrepancy without storing the full address.
- No Supabase Auth setting was changed by the assistant in this session; the user-saved Dev SMTP settings remain as previously configured.
- No production backend/source setting or production deployment was changed.
- The preview deployment is ready, but actual email delivery remains pending one correctly addressed test.

### Traceability
| Task ID | Work | Branch/environment | Commit / deployment | Verification |
|---|---|---|---|---|
| EMAIL-ROOTCAUSE-15 | Trace missing message to preview frontend hard-coding production Supabase; corroborate via production and Dev logs | Production logs read-only; Dev logs read-only | Production event 2026-11-09T18:51:28Z; Dev reload 2026-11-09T18:38:22Z | Auth sender and project IDs confirm environment mismatch |
| EMAIL-ISOLATION-16 | Route Vercel preview to Dev Supabase and preserve production routing on canonical site | audit/reward-integrity-phase1-20261107 | Root script commit 7b6738c03a4d2ec3b691d83205108c6f550d309a; preview script commit 1bd3b06cb7a9fd41511cce27ec97393be774f21e | GitHub re-fetch plus deployed asset inspection |
| EMAIL-REDIRECT-17 | Make signup confirmation redirect follow current preview origin | audit/reward-integrity-phase1-20261107 | Included in above commits | Deployed script contains dynamic redirect |
| EMAIL-TEST-18 | Verify one correct signup through Dev Gmail SMTP | Pylearn-Dev | Pending user test | Must see Dev mail event and actual email receipt |
| PROD-REVIEW-09 | Any production SMTP or auth change | Production | Not authorized | Requires separate explicit approval |

### File identifiers for code changes
- Root `script.js` blob SHA: `6f5ba7dabdf679e98ff96d0af74b05be52ff24fb` (re-fetched and matched).
- `preview/script.js` blob SHA: `a29d8229050a9c10af31c8da68fee2cd574f291f` (re-fetched and matched).
- Current canonical document blob before this session record: `af7cb128b4d2285345f690bcfffceb7c9e678c5f`.
- Verified documentation commit SHA: 5d78ab91addffb1bca43a3433d2ed1479bfc4bf3.
- Verified documentation blob SHA: 6e2304dbabc294d0624b08ae48a4ab48d7fa8d6d (re-fetched from GitHub and matched the update response).

### Final documentation and deployment checkpoint
- Prior documentation commit: `16dbbeba470c0f9a210db9ffeb77b02d26748fbf`.
- Prior documentation blob: `b50fd438787fc61a1ff53e5477e1d75646ecf7dd`.
- After that checkpoint, Vercel created and marked READY a documentation-only deployment containing the same corrected application code:
  - Deployment ID: `dpl_EupwEDURzxKVXBkhif4DKQ32uubJ`.
  - Deployment URL: `https://pylearn-9hduxfa8g-yabu528s-projects.vercel.app`.
  - Branch alias: `https://pylearn-git-audit-reward-integrity-pha-4fbac1-yabu528s-projects.vercel.app`.
  - Commit: `16dbbeba470c0f9a210db9ffeb77b02d26748fbf`.
- Re-fetched the actual deployed `/script.js` from the READY deployment and confirmed it contains both Supabase project URLs, the Vercel-preview selector, and the dynamic signup redirect.
- The branch alias is the preferred test URL because it follows the latest deployment on this branch.
- The latest document update's commit/blob will be stated after GitHub write and re-fetch verification.


## Session record — clarify Pylearn-Dev Auth redirect allowlist for two Vercel preview branches (2026-11-09)

### User question
- The user reports that Pylearn-Dev Authentication > URL Configuration > Redirect URLs currently contains `https://pylearn-git-feat-server-authoritative-abc05f-yabu528s-projects.vercel.app/**`.
- They ask whether to replace it with the previously supplied audit-branch preview URL or keep the existing entry.

### Verification and decision
- The existing URL is the Vercel feature-branch preview alias for `feat/server-authoritative-rewards-20261107`. It is a distinct hostname from the preview used for the SMTP-routing correction.
- Re-fetched Vercel deployment `dpl_8mJpMPh4LuXpSTwNw8D3cbqvrxxp`; it is `READY`, branch `audit/reward-integrity-phase1-20261107`, commit `b4a496edf7cd933ef4491e20a06394f68cc822f6`, with alias `pylearn-git-audit-reward-integrity-pha-4fbac1-yabu528s-projects.vercel.app`.
- Therefore the user's existing feature-branch redirect entry should not be removed if that preview is still used. Add the audit-branch alias as a second allowed redirect entry so the SMTP-corrected audit preview can complete its confirmation redirect. Do not replace one branch's entry with the other.
- Recommended exact audit preview allowlist entry: `https://pylearn-git-audit-reward-integrity-pha-4fbac1-yabu528s-projects.vercel.app/**`. This is the same verified Vercel branch alias; the `/**` suffix follows the wildcard pattern already used in the user's existing entry.
- The actual test should be opened from the audit-branch preview alias above, because that is the branch where the preview-to-Pylearn-Dev routing correction was applied. The feature-branch URL is not interchangeable with it.
- No Supabase setting was changed by the assistant. User action is still required to add the second allowlist entry.
- No signup attempt or email delivery test was performed in this interaction. Do not claim SMTP delivery is fixed.

### Traceability
- Canonical document before this record: blob `3a19c2e4f6e9b0554e46ca97edc8152611a7424d`.
- Vercel deployment inspected: `dpl_8mJpMPh4LuXpSTwNw8D3cbqvrxxp`, READY, commit `b4a496edf7cd933ef4491e20a06394f68cc822f6`.
- Documentation commit/blob are recorded after the update and GitHub re-fetch verification.


## Session record — requested addition of audit-preview Auth redirect allowlist; write capability unavailable (2026-11-09)

### User authorization
- The user explicitly instructed: "Add it" — referring to adding the verified audit-branch Vercel preview URL to the Pylearn-Dev Supabase Authentication > URL Configuration > Redirect URLs allowlist.
- The user reiterated the mandatory checkpoint rule: every interaction/action must be recorded with structured explanations and exact commit/blob identifiers, followed by GitHub re-fetch verification.

### Environment and target
- Supabase project: Pylearn-Dev, project ref `rhtfripfqwccbhcwgoxy`.
- Existing user-reported allowlist entry to preserve:
  `https://pylearn-git-feat-server-authoritative-abc05f-yabu528s-projects.vercel.app/**`
- Requested additional entry:
  `https://pylearn-git-audit-reward-integrity-pha-4fbac1-yabu528s-projects.vercel.app/**`
- Vercel deployment inspected again in this interaction:
  - Deployment ID: `dpl_8mJpMPh4LuXpSTwNw8D3cbqvrxxp`
  - Status: `READY`
  - Branch: `audit/reward-integrity-phase1-20261107`
  - Commit: `b4a496edf7cd933ef4491e20a06394f68cc822f6`
  - Alias: `pylearn-git-audit-reward-integrity-pha-4fbac1-yabu528s-projects.vercel.app`

### Action attempted and outcome
- Re-fetched the canonical handover before acting; the previously verified blob was `3a19c2e4f6e9b0554e46ca97edc8152611a7424d`.
- Inspected all currently exposed Supabase integration actions. They provide project/database/log/function operations, but no action to read or update Supabase Auth URL Configuration / redirect allowlist.
- The available Browser integration is read-only in this chat context (list tabs and read tab context); it does not expose browser click/type controls for changing the dashboard.
- Therefore the requested Supabase Auth setting **was not changed**. The user must not be told it was added or saved. No Supabase API/dashboard write was attempted through an unsupported route.
- No code, database, SMTP setting, Auth template, production setting, or deployment was changed in this interaction.
- The earlier feature-branch allowlist entry should remain. Add the audit-branch entry as a second entry; do not replace the feature-branch entry.
- Manual action still required in Pylearn-Dev: Authentication → URL Configuration → Redirect URLs → add the exact audit preview wildcard above → Save. Then visually confirm both entries remain listed.

### Next verification gate
- Once the user has saved the entry, confirm that the audit URL appears alongside the existing feature URL.
- Only then run one controlled signup from the audit-branch preview and immediately inspect Pylearn-Dev Auth logs for the new confirmation request and SMTP sender/error outcome.
- Do not claim email delivery is fixed until the message is received and the confirmation link is verified.
- Production remains untouched; no paid option is approved.

### Traceability
- Previous canonical blob fetched before this record: `3a19c2e4f6e9b0554e46ca97edc8152611a7424d`.
- This record documents a blocked requested action, not a successful Supabase configuration change.
- Documentation commit and blob identifiers are provided only after GitHub update and re-fetch verification.


## Session record — user added audit redirect; Supabase connector permissions already grant full access (2026-11-09)

### User update and question
- The user confirms they added the audit-preview redirect URL in Pylearn-Dev.
- They ask whether they can grant ChatGPT additional permission to manage Supabase Authentication redirect settings, and request a permission-page link if such a grant is possible. They accept continuing manually if not possible.

### Permission inspection
- Inspected the ChatGPT app permission state for the specifically named Supabase connector using the plugin-permission settings action.
- Returned state:
  - Global/default app permission: `Allow low-risk actions`.
  - Supabase-specific override: `Allow all actions`.
  - The connector already has its most permissive app-specific action permission; it is configured not to ask before reading or taking actions.
- Therefore there is no additional ChatGPT permission toggle the user needs to enable for this Supabase connector. Changing global permissions would be unnecessary and would broaden access for other apps.
- Important distinction: app permissions control whether existing connector actions may run; they do not create new API capabilities or add missing tool schemas. The exposed Supabase connector actions still do not include an Auth URL Configuration / redirect allowlist read-write action. The Browser connector in this chat context exposes read-only tab inspection, not dashboard interaction.
- Consequently, the earlier inability to add the URL was a connector capability limitation, not a denied permission. No further permission grant or reconnect is expected to solve it.
- The user's manual addition is accepted as user-reported; no independent read-back of the Supabase Auth allowlist is available through the exposed connector.

### Current state and next step
- User reports the audit preview redirect is now added. Preserve the existing feature-branch redirect entry.
- The next step is one controlled signup test using the audit-branch preview URL, followed immediately by inspection of Pylearn-Dev Auth logs. Verify the event and sender before asking the user to wait for email delivery.
- Actual email delivery remains unverified until the message arrives and its confirmation link is tested.
- No Supabase setting was changed by the assistant in this interaction. No code, database, SMTP, production configuration, or deployment was changed.
- No paid option is approved; production remains untouched.

### Helpful navigation
- Pylearn-Dev Auth URL Configuration dashboard route:
  `https://supabase.com/dashboard/project/rhtfripfqwccbhcwgoxy/auth/url-configuration`
- This is a Supabase project settings link, not a ChatGPT permission-grant link. No permission-grant link is needed because Supabase app-specific permission is already Allow all actions.

### Traceability
- Canonical document blob fetched before this record: `ff83602f35f6e1a3694b24112066a9a1e0f519ec`.
- This checkpoint records the user's confirmation and the permission inspection result. Documentation commit/blob IDs follow only after successful GitHub write and re-fetch verification.


## Session record — full handover recovery and continuation readiness (2026-11-11)

### User instruction
The user explicitly required strict continuation from this canonical file and that every attempt, failure, decision, comment, change, test and next step be recorded in plain English, with exact branch, commit SHA, blob SHA and independent GitHub re-fetch verification. This remains mandatory.

### Canonical recovery
- Repository: `YAbu528/Pylearn`; canonical branch: `audit/reward-integrity-phase1-20261107`; path: `docs/PYLEARN_WEAKNESSES_UPDATED.md`.
- The repository has 42 branches. The exact path was checked on all 42, not only `main`. The file exists on exactly one branch: `audit/reward-integrity-phase1-20261107`; it was absent at this path on the other 41, including `main`.
- The first all-branch batch exceeded the tool execution call limit and did not return a complete result. The checks were repeated in smaller batches, and all 42 branches were checked.
- The complete 1,333-line, 134,343-character handover was fetched and read in eight consecutive ranges (lines 1–1333).
- Starting canonical blob SHA: `fd4091fb50519883da30a259062d9be136226e7e`.
- Latest prior document commit: `cfc15430eeff4b72c7393320104991a7e8d9573a`, message `docs: record redirect added and supabase permission capability check`, dated 2026-11-09 19:38:57 UTC; parent `9d3640447a761400217ecd4421c96391179bad31`.

### Companion documents read in full
- `docs/SERVER_AUTHORITATIVE_REWARDS_DESIGN.md` on `feat/server-authoritative-rewards-20261107`: 234 lines; blob `6b6e31e18ea25a8e8ab644083d3a7d4607c782fe`.
- `docs/SERVER_AUTHORITATIVE_REWARDS_CONTRACT.md` on the same branch: 126 lines; blob `c2af4f92fff34c2a09a23f9592c44df2dd9e153e`.
- Both confirm the server-authoritative reward boundary is implemented in Pylearn-Dev and integrated on the feature branch, but authenticated browser tests and Android regression remain pending. Production rollout is not authorized.

### Current read-only checks
- Pylearn-Dev `rhtfripfqwccbhcwgoxy`: `ACTIVE_HEALTHY`, region `eu-west-1`, PostgreSQL 17.
- `verify-learning-activity`: `ACTIVE`, version 1, `verify_jwt=true`.
- Latest Vercel deployment for audit branch commit `cfc15430eeff4b72c7393320104991a7e8d9573a`: ID `dpl_JDiE3zxYmDEW1rMx3GJNt1kto6Fu`, URL `https://pylearn-cp0p9kbal-yabu528s-projects.vercel.app`, status `READY`. This is a documentation-checkpoint deployment, not proof of runtime signup behavior.
- Known audit preview branch alias: `https://pylearn-git-audit-reward-integrity-pha-4fbac1-yabu528s-projects.vercel.app/`.
- The user previously reported adding this audit alias to Pylearn-Dev Auth Redirect URLs while preserving the feature-branch entry. The allowlist has not been independently read back through the available connector.
- A read-only unified-log query exposed only `pgbouncer_logs` and `postgres_logs`; it did not expose Auth logs in that result. No recent signup or SMTP/Auth event was verified in this recovery.
- No fresh signup, email receipt, sender identity, confirmation-link, authenticated reward request or mobile test was performed.

### Exact continuation point recovered
1. The user reports that a dedicated PyLearn Gmail mailbox and Google App Password were created. No secret was shared.
2. The user reports that custom SMTP settings were saved successfully in **Pylearn-Dev only**: sender name `PyLearn`, host `smtp.gmail.com`, port `465` with implicit SSL/TLS, and the dedicated Gmail address as sender and SMTP username.
3. The user reports adding the audit preview redirect URL in Pylearn-Dev. This remains user-reported, not independently read back.
4. Earlier email tests failed. One earlier Vercel preview was found to be using production Supabase; preview routing was corrected on the audit branch and the deployed script was inspected in the prior checkpoint.
5. The next step is one controlled signup from the audit-branch preview, then inspect Inbox/Spam/All Mail, visible sender name/address, message body and confirmation-link destination. If no message arrives, stop and diagnose before retrying.
6. Use a synthetic development account and an inbox controlled by the user. Do not ask for or record passwords, App Passwords, OTPs or full private email addresses.
7. After delivery is verified, continue authenticated reward-flow tests, then Android Chrome and Samsung Internet regression. Keep all work on preview/Pylearn-Dev. Production remains untouched and requires separate explicit approval.

### Failed documentation-write attempt in this session
- An initial attempt to append this recovery record returned a remote connection error before a commit result was returned.
- The canonical file was fetched again immediately afterward. It still had the original blob SHA `fd4091fb50519883da30a259062d9be136226e7e`, 1,333 lines, and no new section. Therefore that attempt did **not** save or change the file. A new write is being attempted from the freshly fetched blob.

### Changes and boundaries
- No application source, migration, database row, Edge Function, Auth/SMTP setting, Gmail account, Vercel configuration or production resource was changed.
- This documentation checkpoint is the only intended write. No paid option or billable resource was introduced.

### Traceability
| Task ID | Work | Branch/environment | Commit message | Commit SHA | Blob / verification |
|---|---|---|---|---|---|
| HANDOVER-RECOVERY-20261111 | Check exact file path on all 42 branches and read complete handover | `audit/reward-integrity-phase1-20261107` | `docs: record full handover recovery and continuation state` | PENDING | Starting blob `fd4091fb50519883da30a259062d9be136226e7e`; lines 1–1333 read |
| COMPANION-READ-20261111 | Read design and contract completely | `feat/server-authoritative-rewards-20261107` | Read-only | No source commit | Blobs `6b6e31e18ea25a8e8ab644083d3a7d4607c782fe`, `c2af4f92fff34c2a09a23f9592c44df2dd9e153e` |
| ENV-RECHECK-20261111 | Recheck Dev project, verifier, preview deployment and log-source availability | Pylearn-Dev + Vercel | Read-only | No source commit | Dev healthy; verifier active/JWT required; preview READY; Auth logs not exposed in queried unified-log sources |
| EMAIL-TEST-18 | One controlled signup and actual Gmail delivery/redirect verification | Audit preview + Pylearn-Dev | No code commit planned | PENDING — user test not yet performed | No receipt or Auth event verified |
| REWARD-E2E-19 | Authenticated reward, negative-case, duplicate, retry and account-switch tests | Feature preview + Pylearn-Dev | `test(rewards): verify authenticated learning reward flow` | PENDING | Blocked on authenticated browser session |
| MOBILE-REGRESSION-20 | Android Chrome and Samsung Internet regression | User Android device + preview | `test(mobile): verify preview auth and learning sync` | PENDING | Not run |
| PROD-REVIEW-21 | Review any production rollout | Production | No production change planned | PENDING — separate explicit approval required | Not authorized |

### Exact next action
Open the audit-branch preview alias and make **one** signup using a development-only test account and an inbox you control. Privately verify the recipient address spelling first. Report only the on-screen result and whether the email arrived; do not share the address, password, App Password or verification code.


## Session record — confirmation-email failure diagnosis and preview isolation verification (2026-11-11)

### User report
The user tested account creation and received the UI error **"Error sending confirmation email"**. The user also questioned whether the preview was actually connected to Pylearn-Dev or was using the live/production version. The user reiterated the strict documentation requirement: record attempts, failures, comments, findings and decisions in plain English with exact commit/blob traceability.

### Important finding — the preview did use Pylearn-Dev, not production
Read-only checks establish the actual routing for the failed request:

- The browser request's Auth log was recorded by Supabase project ref `rhtfripfqwccbhcwgoxy`, whose project name is `Pylearn-Dev`, status `ACTIVE_HEALTHY`, region `eu-west-1`.
- The failed Auth request log's referrer was the audit preview hostname:
  `https://pylearn-git-audit-reward-integrity-pha-4fbac1-yabu528s-projects.vercel.app/`.
- The audit branch `script.js` blob `6f5ba7dabdf679e98ff96d0af74b05be52ff24fb` explicitly checks `window.location.hostname.endsWith(".vercel.app")`. For a Vercel hostname it selects the Pylearn-Dev URL `https://rhtfripfqwccbhcwgoxy.supabase.co` and the corresponding Pylearn-Dev publishable key. Non-Vercel hosts select production ref `vzgbxoxscmlmacxciwze`.
- The Vercel deployment currently serving the audit alias was read back as READY and tied to Git branch `audit/reward-integrity-phase1-20261107`, commit `3ffff87673a9fd237836786ffb8d7de42b9a6c98`, deployment ID `dpl_6pyrx8Bawpncz2jfajfbaCPaHgyk`. Its alias is the same audit preview hostname shown in the Auth log.
- The HTML file blob on that branch is `2d296b774e979b82909d9afecaed6233e96c04fa`; it loads `script.js`.
- Therefore, this specific signup attempt demonstrably reached Pylearn-Dev. It was not routed to the production Supabase project. The UI and branding may look like the live site because the preview deploys the same site source, but the backend selected by this Vercel preview is Pylearn-Dev.
- Caution: the routing condition is broad: any hostname ending in `.vercel.app` uses Dev, while GitHub Pages and non-Vercel/custom hosts use production. Do not test account creation on the GitHub Pages live URL. Keep using the exact audit preview alias above.

### Exact SMTP root cause from Pylearn-Dev Auth logs
- The Auth log source is available as `auth_logs` (and `auth_audit_logs`); the earlier recovery query had only checked the then-visible source list and did not surface Auth logs. This session discovered Auth logs with `select distinct source from logs`.
- The relevant Auth request was `POST /signup`, returned HTTP 500 / `unexpected_failure`, with the SMTP provider response:
  `535 5.7.8 Username and Password not accepted` from Gmail (`gsmtp`, BadCredentials).
- Several signup requests in the same short test window show the same SMTP authentication rejection. The user-facing generic "Error sending confirmation email" is the frontend-visible result; the detailed provider rejection is only visible in Auth logs.
- This is an SMTP authentication failure. It is not an Auth redirect URL problem, not a Vercel environment variable issue, and not evidence that the request reached production.
- The request was rejected by Gmail at SMTP authentication, before the message could be handed off for delivery. No confirmation email could be delivered by those failed requests.
- The log records a test recipient string, but it is intentionally not copied into this handover to avoid retaining the user's private email address. The user should privately verify the recipient spelling before any later controlled test; that is a separate check from the SMTP credential rejection.
- No credentials, App Password, OTP, full email address or IP address are stored in this record.

### SMTP settings context and current diagnosis
The user previously reported configuring **Pylearn-Dev only** with sender name `PyLearn`, host `smtp.gmail.com`, port `465` using implicit SSL/TLS, and the dedicated Gmail mailbox as sender and SMTP username. The user also reported generating a Google App Password. Those settings and secret values cannot be independently read back through the currently exposed Supabase connector actions.

The Gmail SMTP 535 response means Gmail rejected the SMTP login. Most likely causes to check manually in Pylearn-Dev Auth → SMTP Settings are:
1. SMTP username must be the full dedicated Gmail address, not only the mailbox name.
2. SMTP password must be the Google App Password for that exact mailbox, not its ordinary Google account password. Re-enter the App Password carefully; do not share it in chat.
3. The From/sender email should be the same Gmail mailbox used for SMTP authentication.
4. Keep host `smtp.gmail.com`, port `465`, and implicit SSL/TLS as currently intended. Do not switch ports or TLS modes while the credential mismatch remains unresolved.
5. Confirm the Google account still accepts that App Password and that it has not been revoked. If uncertain, create a fresh App Password privately and replace the saved SMTP password in Pylearn-Dev only. Never paste it into chat or GitHub.

No need to change the redirect allowlist, frontend code, Vercel environment variables or production project to fix this particular error. The Vercel project environment-variable listing returned no project variables; this is expected because Supabase Auth SMTP credentials belong in the Pylearn-Dev project's Auth configuration, not in Vercel frontend variables.

### Documentation/tool attempts and failures in this diagnosis
- First log query attempted to select a nonexistent `log_level` column and failed with `Field "log_level" does not exist`. Retried using `timestamp`, `event_message` and `log_attributes`; this succeeded and exposed the Gmail 535 error.
- A later narrow log query using an assumed path filter returned no rows; the earlier successful Auth log query remains the evidence for the SMTP failure. No claim is based on that empty query.
- Supabase project details, Vercel deployment metadata, Vercel project environment-variable names (without decrypting values), GitHub source and Auth logs were inspected read-only.
- No Auth setting, SMTP credential, frontend source, database row, Edge Function, Vercel variable, production setting or deployment was changed in this diagnosis.
- No further signup was attempted after discovering the SMTP 535 error. Do not repeat signup until the credential settings have been privately checked and corrected.

### Documentation correction for the prior handover write
The previous traceability table temporarily contained `PENDING` for the handover-recovery commit because the GitHub response arrived after the document text was authored. The successful write was independently verified by re-fetching the file:
- Recovery commit SHA: `3ffff87673a9fd237836786ffb8d7de42b9a6c98`.
- Recovery document blob SHA: `37a52ea8f59fb10a6ce73fb36fb418d38b66eac5`.
- Verified content: 1,392 lines, 141,701 characters, including `HANDOVER-RECOVERY-20261111`.
This section corrects the prior table's PENDING entry; it does not alter the historical commit or blob identifiers.

### Current next step
1. User privately reopens Pylearn-Dev → Authentication → SMTP Settings and checks the full Gmail username, sender address, exact App Password for that mailbox, host, port and SSL/TLS mode as listed above.
2. If any credential is uncertain, user replaces only the Pylearn-Dev SMTP password with a newly generated App Password and saves the settings. Do not share any secret with the assistant.
3. Only after the SMTP settings are saved should one controlled signup be attempted from the exact audit preview alias. Then inspect Pylearn-Dev Auth logs once to verify that the 535 error is gone, and check the inbox/spam folders.
4. Continue authenticated reward tests only after email confirmation and sign-in succeed. Android Chrome/Samsung Internet regression remains pending.
5. Production remains untouched and any production rollout still requires separate explicit approval. No paid option or billable resource is authorized.

### Traceability
| Task ID | Work | Branch/environment | Commit / deployment | Blob / evidence |
|---|---|---|---|---|
| EMAIL-DIAG-20261111 | Inspect signup failure, Auth logs, source routing and Vercel deployment | Audit preview + Pylearn-Dev | Read-only; deployment `dpl_6pyrx8Bawpncz2jfajfbaCPaHgyk`, source commit `3ffff87673a9fd237836786ffb8d7de42b9a6c98` | `script.js` blob `6f5ba7dabdf679e98ff96d0af74b05be52ff24fb`; Gmail SMTP 535 log response |
| EMAIL-TEST-18 | First controlled signup test | Audit preview + Pylearn-Dev | No code commit | Failed: Gmail rejected SMTP login; do not retry before correcting credentials |
| HANDOVER-RECOVERY-20261111-LEDGER-CORRECTION | Replace temporary PENDING traceability entry with verified IDs | `audit/reward-integrity-phase1-20261107` | Recovery commit `3ffff87673a9fd237836786ffb8d7de42b9a6c98` | Verified recovery blob `37a52ea8f59fb10a6ce73fb36fb418d38b66eac5`; this new diagnosis checkpoint's commit/blob IDs follow after write and re-fetch |
| REWARD-E2E-19 | Authenticated reward-flow tests | Feature preview + Pylearn-Dev | PENDING | Blocked on working email confirmation/sign-in |
| MOBILE-REGRESSION-20 | Android Chrome and Samsung Internet regression | User Android device + preview | PENDING | Not run |
| PROD-REVIEW-21 | Production rollout review | Production | PENDING — separate explicit approval required | Not authorized |


### Traceability completion — SMTP diagnosis checkpoint
The immediately preceding diagnosis write is now recorded with its returned GitHub identifiers:
- Commit SHA: `8144d81a971c13d9775b364cb28e8ab174bd1aa0`.
- New canonical document blob SHA: `8276c61fdddd8df2590da244b5259a00ff4cc6f5`.
- The exact file was re-fetched from `audit/reward-integrity-phase1-20261107`; the new diagnosis section and all 1,463 lines were present. The re-fetched blob matched `8276c61fdddd8df2590da244b5259a00ff4cc6f5`.


## Session record — user asks assistant to inspect SMTP settings directly (2026-11-11)

### User request
The user asked whether the assistant could check the Pylearn-Dev SMTP settings directly, noting that the assistant has access to the Supabase account and this specific project.

### What was checked directly
- Re-read the currently exposed Supabase connector action catalogue. It includes project metadata, database/SQL, logs, Edge Functions, keys and other project operations, but **does not expose an Auth SMTP settings read action or an Auth SMTP settings update action**.
- Re-read Pylearn-Dev project metadata: project ref `rhtfripfqwccbhcwgoxy`, name `Pylearn-Dev`, status `ACTIVE_HEALTHY`, region `eu-west-1`.
- Queried recent `auth_logs`. The relevant signup attempts still show Gmail SMTP response `535 5.7.8 Username and Password not accepted`, HTTP 500, from the audit preview referrer.
- No newer signup attempt after the 01:12:30Z SMTP failure was identified in the recent Auth log results. A later localhost request at 01:17:36Z returned 200 but was not a signup failure and did not expose SMTP configuration.
- This confirms the failure diagnosis, but it does **not** reveal the currently saved SMTP username, sender address, host, port, TLS mode or password.

### Access limitation — important clarification
The user has granted the Supabase connector access to the project, but "project access" does not mean every Supabase dashboard setting is exposed as a tool action. In this chat the connector has no Auth SMTP settings retrieval/update action. SQL cannot read Auth SMTP provider secrets, and the assistant must not try to extract secrets from internal database tables or logs. No available safe action can independently inspect the saved SMTP credential values.

Therefore the assistant cannot truthfully claim it has checked the actual saved SMTP fields or correct them. The user must inspect those fields in the dashboard, or use a supported dashboard-control workflow that is explicitly available and authorized. Do not ask the user to reveal any secret in chat.

### User-facing next step
Ask the user to open Pylearn-Dev → Authentication → SMTP Settings and privately verify the full Gmail username, sender address, App Password for that same mailbox, host `smtp.gmail.com`, port `465`, and implicit SSL/TLS. If the password is uncertain, replace it privately with a new App Password and save. Then the assistant can inspect the next Auth log event to confirm whether Gmail's 535 rejection has stopped. Do not ask for another signup until the settings have been checked.

### No changes made
This was a read-only inspection. No Supabase Auth setting, SMTP credential, database row, source file, Vercel setting, deployment or production resource was changed. No paid option was used or authorized.

### Traceability
| Task ID | Work | Branch/environment | Commit | Blob / result |
|---|---|---|---|---|
| SMTP-ACCESS-CHECK-20261111 | Inspect available Supabase actions, project metadata and latest Auth logs | Pylearn-Dev `rhtfripfqwccbhcwgoxy` | Read-only | Project remains ACTIVE_HEALTHY; Auth logs still show Gmail 535; no SMTP settings read/write action is exposed |
| DOC-SMTP-ACCESS-LIMIT-20261111 | Record user request, connector limitation and safe next step | `audit/reward-integrity-phase1-20261107` | Commit/blob IDs recorded after successful write and re-fetch | Starting blob `a7ac9b062265c0c0c6f34040910b7cb0fb8ca252` |

## Session record — SMTP encryption mode clarification (2026-11-11)

### User update
The user privately checked the Pylearn-Dev SMTP settings and confirmed:
- SMTP host: `smtp.gmail.com` (the user initially typed the host with uppercase letters; DNS hostnames are case-insensitive, but the conventional lowercase spelling is preferred).
- Port: `465`.
- SMTP username: the full Gmail address.
- SMTP password: the Google App Password generated for that exact Gmail account.
- Sender email: identical to the SMTP username.
- Sender name: `PyLearn`.
- The user could not find a separate setting labelled implicit SSL or TLS.

### Documentation check and technical conclusion
- Current Supabase custom SMTP documentation lists the SMTP host, port, user, password and From address/name configuration. Its documented configuration example does not include a separate SSL/TLS-mode field.
- Google's official Gmail SMTP documentation specifies `smtp.gmail.com:465` as **implicit SSL/TLS**. Port `587` is the alternative that uses TLS via STARTTLS.
- Therefore, for the selected Gmail host and port 465, the transport mode is determined by the port/protocol; the user does not need to find or enable a separate implicit-TLS dropdown in the Supabase dashboard.
- The confirmed host/port combination is correct. Do not change to port 587 merely because the dashboard has no explicit TLS selector.
- The earlier Auth log error `535 5.7.8 Username and Password not accepted` is an SMTP authentication rejection, not a TLS-mode error. The user's confirmation of the visible fields does not by itself prove Gmail now accepts the saved App Password.
- Do not request or receive the App Password or full email address in chat.

### Current next step
1. If the user has not already done so, press Save on the Pylearn-Dev SMTP settings page even though the visible values are unchanged.
2. Then perform one controlled signup attempt from the exact audit preview deployment only; do not use the GitHub Pages production site for this test.
3. Inspect Pylearn-Dev Auth logs once for the result. A successful SMTP send should no longer show Gmail's `535` rejection; then the user should check inbox and spam for the confirmation message.
4. If `535` persists, investigate the App Password/account authentication separately (including whether the App Password remains valid and belongs to the exact mailbox). Do not treat the absence of a TLS dropdown as the cause.
5. Keep production untouched; no paid option or billable resource is authorized.

### Sources consulted
- Supabase official guide, Send emails with custom SMTP: https://supabase.com/docs/guides/auth/auth-smtp
- Google official Gmail SMTP documentation: https://developers.google.com/workspace/gmail/imap/imap-smtp
- Google Workspace Help, Send email from a printer, scanner, or app: https://knowledge.workspace.google.com/admin/gmail/send-email-from-a-printer-scanner-or-app

### Changes and verification
- This checkpoint records the user's report and documentation-based clarification only.
- No SMTP setting, credential, database row, application source file, Vercel setting, deployment or production resource was changed.
- No signup was triggered by the assistant in this session.

### Traceability
| Task ID | Work | Branch/environment | Commit | Blob / evidence |
|---|---|---|---|---|
| SMTP-TLS-MODE-CLARIFICATION-20261111 | Verify whether Supabase requires a separate implicit SSL/TLS selector for Gmail port 465 | Pylearn-Dev configuration guidance; audit branch documentation | Commit/blob IDs recorded after write and independent re-fetch | Supabase custom SMTP guide + Google's official port/encryption table |


# Structured session report — SMTP save confirmation and post-save log audit (2026-11-11)

> This is a detailed chronological work record, not a code-only checkpoint. It records the user's clarification, the exact read-only checks performed, failed diagnostic queries, the evidence found, what the evidence does and does not prove, the current blocker, and the next controlled test. No secrets or full email addresses are stored here.

## 1. Objective

Continue the Pylearn-Dev Gmail SMTP investigation after the user confirmed that the SMTP form had already been saved. Determine whether any signup attempt after that save reached Gmail successfully, and update the canonical handover with a properly structured account of the work.

## 2. User-provided configuration confirmation

The user clarified that the SMTP settings were saved well before this conversation and confirmed the visible values privately:

| Field | User-confirmed value | Assessment |
|---|---|---|
| SMTP host | `smtp.gmail.com` | Correct Gmail SMTP hostname; capitalization is not significant for DNS hostnames |
| SMTP port | `465` | Correct for Gmail implicit SSL/TLS |
| SMTP username | Full Gmail address | User confirms it is the full address |
| SMTP password | Google App Password generated for that same Gmail account | User confirms; secret not requested or recorded |
| Sender email | Same address as SMTP username | Correct alignment |
| Sender name | `PyLearn` | Correct application display name |
| Separate SSL/TLS selector | User could not find one | Not required as a separate visible selector for this host/port combination |

The user also corrected the workflow: do not ask them to save the same settings again; they had already pressed Save.

## 3. Technical interpretation of the encryption setting

- Supabase's current custom SMTP guide documents the SMTP host, port, user, password and sender address, and does not require a separate SSL/TLS dropdown in the documented configuration.
- Google's official Gmail SMTP documentation specifies `smtp.gmail.com` on port `465` for implicit SSL/TLS. Port `587` is the STARTTLS alternative.
- Therefore the absence of a separately labelled "implicit SSL/TLS" option is not a configuration omission. Keep port 465; do not change to 587 merely to find an encryption selector.
- The earlier Gmail response `535 5.7.8 Username and Password not accepted` is an SMTP authentication rejection. It is not evidence of a TLS negotiation failure.
- The user's report confirms what they entered, but only a new SMTP send attempt and its resulting logs can prove whether Gmail now accepts the saved credential.

Official references:
- Supabase: https://supabase.com/docs/guides/auth/auth-smtp
- Google Gmail SMTP: https://developers.google.com/workspace/gmail/imap/imap-smtp
- Google Workspace Help: https://knowledge.workspace.google.com/admin/gmail/send-email-from-a-printer-scanner-or-app

## 4. Exact actions performed in this continuation

### 4.1 Re-read the canonical handover before changing it
- Repository: `YAbu528/Pylearn`.
- Branch: `audit/reward-integrity-phase1-20261107`.
- File: `docs/PYLEARN_WEAKNESSES_UPDATED.md`.
- Starting blob SHA verified before writing: `4625b47d7e693563d0f42bc63c22d6332ed2e4de`.
- The fetched file contained the previous SMTP TLS clarification and the earlier detailed project handover.
- No blind overwrite was attempted.

### 4.2 Inspected the available Supabase log-query actions
- Confirmed that the available Supabase connector exposes a read-only unified-log query action.
- Target project: Pylearn-Dev, project ref `rhtfripfqwccbhcwgoxy`.
- No SMTP settings were read or changed by this inspection.

### 4.3 First diagnostic SQL attempt — rejected
The first query requested fields including `log_level`. Supabase returned:
`Field "log_level" does not exist.`
This was a query-schema mistake, not a project or SMTP failure. No data was changed.

### 4.4 Second diagnostic SQL attempt — rejected
The second query used `SELECT *`. The log-query service rejected it with:
`restricted wildcard (*) in a result column`.
This was also a query-format restriction, not a project or SMTP failure. No data was changed.

### 4.5 Third diagnostic SQL attempt — successful
A corrected read-only query selected:
- `timestamp`
- `source`
- `event_message`
- `log_attributes`

It filtered the unified `logs` stream to `source = 'auth_logs'`, the last 24 hours, newest first, with a 50-row limit.

### 4.6 Results from Pylearn-Dev Auth logs
The latest relevant signup-related Gmail SMTP errors returned by the query were:

| UTC time | Request type | Result | Meaning |
|---|---|---|---|
| 2026-11-11 01:12:10 | POST `/signup` | HTTP 500; Gmail `535 5.7.8 Username and Password not accepted` | Gmail rejected SMTP authentication |
| 2026-11-11 01:12:22 | POST `/signup` | HTTP 500; same Gmail 535 rejection | Same failure |
| 2026-11-11 01:12:23 | POST `/signup` | HTTP 500; same Gmail 535 rejection | Same failure |
| 2026-11-11 01:12:30 | POST `/signup` | HTTP 500; same Gmail 535 rejection | Same failure |

All four signup errors refer to the audit preview host:
`https://pylearn-git-audit-reward-integrity-pha-4fbac1-yabu528s-projects.vercel.app/`

The log events are from Pylearn-Dev (`rhtfripfqwccbhcwgoxy`), confirming the failing signup attempts were not routed to the production Supabase project.

The log data includes an email-like account identifier in the raw result. It is deliberately not copied into this handover to avoid retaining a full personal address. The error details needed for diagnosis are preserved above.

### 4.7 Other log events and what they mean
- At 2026-11-11 01:20:26 UTC, Auth emitted a reloader event stating that the API was "reloading api with new configuration". This is consistent with a configuration reload after settings were saved, but by itself it does not prove which exact setting changed or that Gmail accepted the password.
- At 2026-11-11 01:27:56 UTC, a GET request to `/admin/custom-providers` from `http://localhost:3000` returned HTTP 200. This is not a signup request and does not test SMTP delivery.
- The query returned no newer signup confirmation attempt after the four 01:12 failures. Therefore there is currently no post-save signup result in the inspected logs to confirm success or failure.
- A separate 01:11:32 UTC sign-in request returned `400: Invalid login credentials`. That is a password sign-in failure and is not the SMTP 535 error.

## 5. Evidence-based status

**Confirmed**
1. The user already saved the SMTP settings; the assistant did not ask them to repeat the save.
2. The visible Gmail host/port combination is appropriate: `smtp.gmail.com:465` uses implicit SSL/TLS.
3. The previous test attempts reached Pylearn-Dev from the audit preview.
4. Gmail previously rejected SMTP authentication with 535.
5. The latest inspected logs contain no signup attempt after the 01:12:30 UTC failure.
6. No SMTP setting, credential, source code, deployment or production resource was modified by the assistant during this continuation.

**Not yet confirmed**
1. Whether Gmail accepts the currently saved App Password.
2. Whether a confirmation email can now be delivered.
3. Whether the user's email confirmation and sign-in flow work end-to-end.

**Important boundary**
The assistant cannot initiate a real signup as the user because that requires the user to submit the signup form with their own chosen account details. The assistant can inspect the resulting Pylearn-Dev logs immediately after the user performs one controlled test. Do not create a dummy account, invent credentials, or ask the user to disclose their password or App Password.

## 6. Current next action — one controlled test

1. Open the audit preview deployment, not the GitHub Pages production site:
   `https://pylearn-git-audit-reward-integrity-pha-4fbac1-yabu528s-projects.vercel.app/`
2. Perform one signup attempt using an email address the user controls. Do not reuse a misspelled or unintended address from the previous test. Do not share the address or password in chat.
3. Tell the assistant only that the signup attempt has been submitted (and, if shown, the non-secret on-screen result).
4. The assistant will query Pylearn-Dev Auth logs for the new timestamp and inspect whether Gmail returned another 535, a different SMTP error, or a successful send.
5. If SMTP succeeds, check inbox and spam for the confirmation email, then test confirmation and sign-in.
6. If 535 persists, investigate the App Password/account security separately. The TLS dropdown is not the cause indicated by the evidence.

## 7. Scope, permissions and safety constraints

- Environment: audit preview + Pylearn-Dev only.
- Production: untouched; no production test or rollout authorized.
- Cost: no paid service, upgrade, add-on or billable resource used or authorized.
- Secrets: no SMTP password, App Password, full Gmail address or login password requested or stored.
- Data: all actions in this continuation were read-only log inspection plus a GitHub documentation update.
- Source code and deployment: no source code edits and no new deployment.

## 8. Full change and evidence ledger

| Step | Action | Outcome | Branch / environment | Evidence / trace |
|---|---|---|---|---|
| 1 | User clarified SMTP form had already been saved | Accepted; no repeat-save instruction | Pylearn-Dev | User report, 2026-11-11 |
| 2 | Reconfirmed SMTP host, port, username, password ownership, sender address/name | Values align with Gmail port-465 setup; credentials themselves not independently inspected | Pylearn-Dev | User report; no secrets retained |
| 3 | Checked Supabase and Google SMTP documentation | No separate Supabase TLS selector required; Gmail 465 = implicit SSL/TLS | Documentation | Official URLs in section 3 |
| 4 | Queried logs with a non-existent `log_level` field | Query rejected; no project change | Pylearn-Dev | Error: field does not exist |
| 5 | Queried logs with wildcard `SELECT *` | Query rejected by restricted-wildcard rule; no project change | Pylearn-Dev | Error: restricted wildcard |
| 6 | Re-ran query with explicit supported columns | Query succeeded; retrieved latest 24-hour Auth events | Pylearn-Dev | Auth logs, section 4.6 |
| 7 | Compared latest signup timestamps with prior failed attempts | No post-save signup attempt visible; result remains untested | Audit preview + Pylearn-Dev | Latest signup logs still 01:12:30 UTC |
| 8 | Appended this structured report to canonical handover | Saved and independently re-fetched; identifiers below | `audit/reward-integrity-phase1-20261107` | Commit/blob below |

## 9. GitHub checkpoint and independent verification

- Repository: `YAbu528/Pylearn`
- Branch: `audit/reward-integrity-phase1-20261107`
- Exact path: `docs/PYLEARN_WEAKNESSES_UPDATED.md`
- Starting blob SHA: `4625b47d7e693563d0f42bc63c22d6332ed2e4de`
- Commit message: `docs: record detailed SMTP post-save log audit`
- Commit SHA: `19ea774ef07cdb9e41b75a06dc6b8306dd88c08e`.
- New blob SHA: `51872a46cdf6f319175da0813714bb1899216ad4`.
- Independent re-fetch: completed from the same branch and exact path; the fetched blob matched `51872a46cdf6f319175da0813714bb1899216ad4`. The structured report heading, full change ledger and verification section were all present.
- This second write fills in the identifiers inside this report itself. Its own new commit/blob identifiers are recorded in the follow-on traceability note immediately below after the second write is verified.


### Follow-on traceability note — identifiers inserted into the structured report
The write that inserted the identifiers above has its own GitHub result:
- Commit SHA: `319d3c81019b7e4a1a0627bc28e588699d73bfb2`.
- Blob SHA: `a291e51b9cf9772a0d7c64d0ac630deb6528459d`.


# Structured session report — SMTP signup response versus server log (2026-11-11)

## 1. User's observed result

The user performed the requested controlled signup attempt from the audit preview. The page displayed the message:

> "You're sending confirmation link."

This is recorded as the exact user-reported on-screen result. The user did not share their email address or password in the conversation, and neither is retained in this report.

## 2. Exact server-side check

Immediately after the user reported the result, the assistant queried the Pylearn-Dev unified Auth logs.

- Supabase project: Pylearn-Dev
- Project ref: `rhtfripfqwccbhcwgoxy`
- Log source: `auth_logs`
- Query window: from 2026-11-11 01:30:00 UTC onward, newest first, limit 30
- Selected fields: timestamp, HTTP method, path, status, error, referer and auth action
- The query returned one matching signup/confirmation event in that interval.

### Matching event

| Field | Result |
|---|---|
| Timestamp | 2026-11-11 01:40:44 UTC |
| Method | POST |
| Auth action | `user_confirmation_requested` |
| Request path | Auth request path recorded as `/` in the structured attributes |
| HTTP status | 500 |
| Error | Gmail SMTP `535 5.7.8 Username and Password not accepted` |
| Referer | Audit preview deployment |
| Project | Pylearn-Dev (`rhtfripfqwccbhcwgoxy`) |

The raw log included an account identifier. It is intentionally omitted from this document to avoid retaining a personal email address.

## 3. Interpretation — UI message is not proof of email delivery

The browser displayed a confirmation-link message, but the matching server-side Auth event records an SMTP authentication failure and HTTP 500. Therefore:

- The user successfully reached the signup/confirmation-request flow from the intended audit preview.
- Supabase Auth attempted to request/send the confirmation message.
- Gmail rejected the SMTP authentication with `535 5.7.8 Username and Password not accepted`.
- The visible "sending confirmation link" text is not evidence that Gmail accepted the message or that an email was delivered.
- Email delivery is **not confirmed**. The evidence currently indicates that this attempt failed at the SMTP authentication stage.
- This remains the same core failure as the earlier 01:12 UTC attempts, despite the user having saved the SMTP settings and despite the Auth API configuration-reload event.

The error is an SMTP username/password authentication rejection. It is not evidence that port 465 or the absence of a separate TLS selector is wrong. The user's privately confirmed host/port combination remains `smtp.gmail.com:465`; do not switch ports solely because of this 535 response.

## 4. Current evidence-based status

**Confirmed**
1. A new user-controlled signup attempt occurred after the prior log audit.
2. It originated from the audit preview deployment and reached Pylearn-Dev.
3. Supabase Auth emitted `user_confirmation_requested`.
4. The request ended with HTTP 500 and Gmail `535 5.7.8 Username and Password not accepted`.
5. The page's confirmation-link message did not correspond to a confirmed successful SMTP send in the server log.

**Not confirmed**
1. That Gmail accepted the saved App Password.
2. That a confirmation email was delivered.
3. That the user received a confirmation email.
4. That email confirmation and subsequent sign-in work end-to-end.

## 5. Next diagnostic step

Do not repeat signup attempts yet. First investigate the Gmail SMTP credential privately in the Google account that owns the sender mailbox:

1. Confirm privately that the App Password was generated for the exact mailbox used as the SMTP username and sender address.
2. Check whether that App Password is still valid and whether it was copied into the SMTP password field exactly, without added spaces or omitted characters.
3. If uncertain, generate a fresh App Password for that same mailbox and replace the saved SMTP password privately in Pylearn-Dev. Never send the password or full email address in chat.
4. After the user confirms the private check/update is complete, perform one controlled signup attempt and inspect the new Auth log once.
5. If Gmail still returns 535, stop repeated signup attempts and investigate Gmail account/App Password eligibility or authentication restrictions before trying again.

No further SMTP configuration changes were made by the assistant during this session. No user account was created by the assistant.

## 6. Scope and safety

- Work was limited to read-only Auth log inspection and the GitHub handover document.
- Only the audit preview and Pylearn-Dev were involved.
- Production was not accessed or changed.
- No paid service, upgrade, subscription or billable resource was used or authorized.
- No credentials, full email address, or other secret are recorded here.
- No source code, database row, SMTP setting, Vercel setting or deployment was changed.

## 7. Permanent handover and checkpoint-saving rules for every future ChatGPT conversation

**This section is a standing instruction for every future assistant/chat continuing the PyLearn project. It is not limited to SMTP work. The next assistant must read and follow it before making project changes.**

### Canonical destination
- Repository: `YAbu528/Pylearn`
- Canonical file: `docs/PYLEARN_WEAKNESSES_UPDATED.md`
- Working branch for this current audit stream: `audit/reward-integrity-phase1-20261107`
- Do not silently switch branches. If the active branch changes, record why and identify the new branch explicitly.

### Before every document edit
1. Fetch the latest version of the canonical file from the exact branch and path.
2. Read the relevant existing sections and preserve the entire existing document.
3. Compare the fetched blob SHA with the latest known checkpoint SHA. If it differs unexpectedly, stop, inspect the change and reconcile; never blindly overwrite.
4. Build the update from the freshly fetched full content, not an old local copy or remembered text.

### What every session record must contain
Write a structured, chronological explanation in plain English. Do not write only a code-style summary or a list of commit IDs. Include, as applicable:
- Date and objective.
- User's request, correction, decision or authorization.
- Exact repository, branch, file path, environment and project ref involved.
- What was inspected and the exact tools/actions or queries used (without secrets).
- What was attempted, including failed attempts and their exact error/result.
- Findings and evidence, with timestamps and relevant status/error codes.
- Technical interpretation: what the evidence proves and what it does not prove.
- Changes made and their before/after state.
- Tests performed, test device/browser where relevant, and observed results.
- Anything not tested or still uncertain.
- Explicit scope boundaries: what was not changed, especially production, paid resources and secrets.
- Concrete next step and any user action required.
- A chronological change/evidence ledger where it improves traceability.

### After every document write — mandatory independent verification
1. Capture the GitHub update response's commit SHA and new content blob SHA.
2. Immediately fetch the same exact file again from the same branch and path.
3. Verify that the fetched blob SHA exactly matches the update response's content SHA.
4. Inspect the re-fetched content and confirm the newly added/edited section is actually present and complete.
5. If either the SHA comparison or content check fails, stop. Do not claim the checkpoint was saved successfully; diagnose and retry safely.
6. Record the exact repository, branch, path, commit SHA and blob SHA in the document's traceability/checkpoint section. When recording a write's own identifiers requires a follow-up write, repeat the same fetch-before-write and fetch-after-write verification sequence for that follow-up.
7. Also report the verified identifiers to the user in the conversation so they can independently trace the checkpoint.

### Continuity rules for the next chat
- At the start of a new PyLearn conversation, read this canonical document first and use it as the project handover source.
- Continue from the latest verified checkpoint, not from assumptions or stale summaries.
- If the user reports a new test result, inspect the relevant live evidence before deciding whether it passed.
- Never say a feature, fix, deployment, email, or test is successful unless the evidence actually verifies it.
- Keep user explanations understandable and sufficiently detailed; preserve failed attempts and lessons learned, not only successful outcomes.
- Never store credentials, App Passwords, full email addresses, OTPs or other secrets in the document.
- Never modify production or create paid/billable resources without separate explicit authorization.
- Keep preview-first testing and the user's Android-only testing constraints in view.
- Do not ask the user to repeat instructions that are already recorded here.

## 8. Change and evidence ledger

| Step | Action | Result | Environment | Evidence |
|---|---|---|---|---|
| 1 | User submitted one controlled signup attempt | UI displayed "You're sending confirmation link." | Audit preview | User report, 2026-11-11 |
| 2 | Queried Pylearn-Dev Auth logs after the attempt | One matching event at 01:40:44 UTC | Pylearn-Dev | Read-only log query |
| 3 | Compared UI result with server-side result | HTTP 500; Gmail 535 authentication rejection | Audit preview → Pylearn-Dev | Auth event timestamp, status and error |
| 4 | Determined delivery status | Email delivery not confirmed; log indicates SMTP failure | Pylearn-Dev | Matching Auth event |
| 5 | Added permanent checkpoint-saving instructions for future chats | Standing rules now documented in canonical handover | GitHub audit branch | This structured report |
| 6 | Re-fetched and verified the updated document | Pending identifiers below | Same branch and path | Must match the write response blob SHA |

## 9. GitHub checkpoint and independent verification

- Repository: `YAbu528/Pylearn`
- Branch: `audit/reward-integrity-phase1-20261107`
- Exact path: `docs/PYLEARN_WEAKNESSES_UPDATED.md`
- Starting blob SHA verified before this write: `a291e51b9cf9772a0d7c64d0ac630deb6528459d`
- Commit message: `docs: record signup SMTP result and permanent handover rules`
- Commit SHA: `3fc4b3232dcea0005570938ee43dfa042f780301`.
- New blob SHA: `44c2b8cc3216fad5303cb933c3946fc72f420b0c`.
- Independent re-fetch: completed from the same branch and exact path; the fetched blob matched the returned content SHA. The SMTP result report and permanent handover rules were present.

## 10. Close-out

The new signup attempt did not demonstrate successful email delivery. The matching Pylearn-Dev Auth log still shows Gmail rejecting SMTP authentication with 535. The permanent checkpoint-saving protocol has been added so future ChatGPT conversations know exactly where and how to preserve project work. The next action is a private verification of the Gmail App Password/account alignment before another controlled test.


### Follow-up checkpoint traceability — completion of identifiers
The follow-up write that filled the preceding report's identifiers was also independently re-fetched from the same branch and path. Its returned blob SHA matched the fetched blob:
- Repository: `YAbu528/Pylearn`
- Branch: `audit/reward-integrity-phase1-20261107`
- Path: `docs/PYLEARN_WEAKNESSES_UPDATED.md`
- Commit SHA: `79e0ad97b19fc81fbd7a2f59db36047c168323b6`
- Blob SHA: `5f0ef5f3f25ec575bf10c0620bc91c6086a5bb8f`
- Verification: fetched blob matched; report and permanent handover section were present. This checkpoint update corrects the missed insertion of the preceding write's IDs; no project implementation state changed.


# Structured session report — Google App Password spacing and replacement decision (2026-11-11)

## User clarification and decision
The user clarified that they did not need to generate another App Password because the password they had was believed to be correct. They also clarified that Google displays each generated App Password with spaces in fixed groups. The user revoked the earlier App Password and decided to continue with the newly generated App Password instead. The user asked whether those displayed spaces should be included when entering the password into the Supabase SMTP password field.

## Technical guidance given
Google's grouped spaces are presentation separators. For the Supabase SMTP password field, enter the App Password as one continuous 16-character string, removing the spaces between the groups. Do not add leading or trailing spaces. This is a formatting instruction only; it does not change the password itself. The App Password must remain private and must never be pasted into ChatGPT, GitHub, screenshots, logs or this document.

## Current status — what is and is not confirmed
- The user reports that the earlier App Password has been revoked.
- The user intends to use the newly generated App Password.
- The user has not yet confirmed in this conversation that the new password has been entered and saved in Pylearn-Dev's SMTP settings without spaces.
- No new signup attempt or Auth log result is reported in this checkpoint.
- The previous confirmed Pylearn-Dev Auth event remains the 2026-11-11 01:40:44 UTC event: POST user_confirmation_requested, HTTP 500, Gmail SMTP 535 5.7.8 authentication rejection. This earlier failure does not prove whether the newly generated password will work.
- Do not claim SMTP is fixed or email delivery works until a fresh controlled preview signup and matching server-side evidence confirm it.

## Environment and scope
- Repository: YAbu528/Pylearn
- Branch: audit/reward-integrity-phase1-20261107
- Canonical file: docs/PYLEARN_WEAKNESSES_UPDATED.md
- SMTP target: Pylearn-Dev Supabase project ref rhtfripfqwccbhcwgoxy
- Production project ref vzgbxoxscmlmacxciwze is out of scope.
- This documentation update does not change Supabase settings, application code, deployments, production resources or paid resources.
- No password or other secret is included in this report.

## Next controlled steps
1. In Pylearn-Dev only, replace the SMTP password with the newly generated Google App Password entered as a continuous string with all display spaces removed; save the SMTP settings.
2. Do not send the password to ChatGPT. Tell the assistant only when the setting has been saved.
3. Perform one controlled signup from the audit preview, not production.
4. Inspect the matching Pylearn-Dev Auth log immediately. A successful UI message alone is not proof of delivery.
5. If the log again shows 535, stop repeated signup attempts and investigate the Gmail account/App Password eligibility and exact account alignment. If SMTP succeeds, check inbox/spam and then test confirmation and sign-in.


### App Password spacing report checkpoint traceability
- Repository: YAbu528/Pylearn
- Branch: audit/reward-integrity-phase1-20261107
- Path: docs/PYLEARN_WEAKNESSES_UPDATED.md
- Commit SHA for the report write: 57d3d87311e555408e88cdb5da88e704fc0eea30
- Blob SHA for the report write: 9f16f00a5efb02a0f8d749d75071ca7168dc9bbe
- Independent re-fetch after report write: verified; fetched blob SHA exactly matched the write response and the new report heading was present.


### Follow-up checkpoint traceability — App Password spacing report
The report write and its first traceability follow-up were independently verified. This entry records both commits and the blob at the end of the first traceability follow-up:
- Repository: `YAbu528/Pylearn`
- Branch: `audit/reward-integrity-phase1-20261107`
- Path: `docs/PYLEARN_WEAKNESSES_UPDATED.md`
- Report write commit: `57d3d87311e555408e88cdb5da88e704fc0eea30`
- Report write blob: `9f16f00a5efb02a0f8d749d75071ca7168dc9bbe`
- Traceability follow-up commit: `74c4e70da57acac16098a9d882adee8643a8af5e`
- Blob after that follow-up: `c2a96c56d359c239fbc3d9afe182844242a03eab`
- Verification: the branch head was independently read as commit `74c4e70da57acac16098a9d882adee8643a8af5e`; the canonical file was fetched from the same branch and contained the complete spacing/replacement report and the traceability details above.


## Session record — new-chat full handover recovery and continuation (2026-11-11)

### User request
The user explained that the previous PyLearn conversation had reached its message/context limit and that this new conversation must continue from the complete canonical handover rather than asking them to repeat project history. They explicitly instructed the assistant to read the entire `PYLEARN_WEAKNESSES_UPDATED.md` document, including its operating rules, before continuing.

### Canonical document recovery and full read
- Repository: `YAbu528/Pylearn`.
- Canonical branch: `audit/reward-integrity-phase1-20261107`.
- Exact path: `docs/PYLEARN_WEAKNESSES_UPDATED.md`.
- The complete UTF-8 document was fetched from the exact branch/path and read in consecutive line ranges covering lines 1–1934.
- Document size at retrieval: 1,934 lines and approximately 186,982 characters.
- Starting/current blob SHA observed on the fetched file: `4df1f962f895c4b2f8bef10cdd00dccb2a8d5d00`.
- The read included the reward-integrity audit baseline, implementation and test history, SMTP/provider research, environment-routing correction, Gmail SMTP troubleshooting, all permanent checkpoint rules, and the latest 2026-11-11 App Password-spacing decision.
- The user’s latest App Password clarification is preserved: the previously used App Password was revoked; a newly generated App Password is intended for use; Google's displayed grouping spaces are separators and must be removed when entering the password into Supabase. The new password must remain private.

### Companion reward-integrity documents read
To satisfy the handover's explicit instruction to read the linked Phase 2 design/contract documents before continuing:
- `docs/SERVER_AUTHORITATIVE_REWARDS_DESIGN.md` was fetched in full from `feat/server-authoritative-rewards-20261107`: 234 lines; blob SHA `6b6e31e18ea25a8e8ab644083d3a7d4607c782fe`.
- `docs/SERVER_AUTHORITATIVE_REWARDS_CONTRACT.md` was fetched in full from the same branch: 126 lines; blob SHA `c2af4f92fff34c2a09a23f9592c44df2dd9e153e`.
- Both confirm that the reward evidence/XP boundary is implemented in isolated Pylearn-Dev and integrated on the feature branch, but authenticated browser end-to-end tests and Android regression remain pending. Production rollout remains separately gated.

### Recovered operating rules — mandatory
1. Treat this canonical document as the single source of truth. Do not create a parallel report or ask the user to repeat information already recorded.
2. Before each document edit, fetch the latest complete file from the exact canonical branch/path, compare its blob SHA with the latest known checkpoint, inspect unexpected changes, and preserve all existing content.
3. For every substantive inspection, discovery, attempt, failure, decision, implementation, test, or change in next steps, append a dated, chronological, plain-English structured record. The user's standing instruction is to record even minor interactions; never silently omit a meaningful exchange.
4. Include exact repository, branch, file path, environment/project ref, relevant commit/blob identifiers, user decisions/approvals/refusals, actions and failed attempts, evidence, interpretation, changes made/not made, tests and results, unresolved risks, production/cost boundaries, and exact next actions.
5. After every document write, capture the returned commit SHA and content blob SHA; immediately fetch the same file from the same branch/path; compare the fetched blob SHA exactly with the write response; inspect the new section for completeness; and report the verified identifiers to the user. If write or verification fails, say so plainly and do not claim it was saved.
6. Never claim that a fix, test, email, deployment or configuration succeeded unless the relevant result was actually inspected. Distinguish user-reported, source-inspected, deployed, runtime-tested and independently verified states.
7. Keep all work preview-first on the appropriate feature/audit branch and Pylearn-Dev. Production project `vzgbxoxscmlmacxciwze` must remain untouched unless the user separately and explicitly approves a specific production action.
8. No paid service, plan, add-on, billable resource or paid Supabase branch may be used without new explicit approval. The previously declined US$0.01344/hour Supabase branch remains declined.
9. Use synthetic development accounts/data. Never copy production user data into Pylearn-Dev.
10. Never store or request passwords, Google App Passwords, OTPs, service-role keys, private tokens, or full private email addresses in chat or this document.
11. Preserve existing accounts, OAuth providers, XP totals/events, achievements, progress, notes, bookmarks, reviews, challenge history, RLS isolation, JWT checks, idempotency and cross-device sync. Never backfill trusted reward evidence from old client-writable flags or reset/recalculate historical XP.
12. Keep the user's Android-only test constraints in view: Android Chrome and Samsung Internet are required regression targets.

### Current technical state recovered
- Production Supabase project: `vzgbxoxscmlmacxciwze`; production remains untouched and no rollout is authorized.
- Development Supabase project: `Pylearn-Dev`, ref `rhtfripfqwccbhcwgoxy`, Free plan, region `eu-west-1`; use synthetic accounts only.
- Dev Edge Function: `verify-learning-activity`, ACTIVE version 1, `verify_jwt=true`.
- Reward implementation: additive private evidence tables/RPC and JWT-verified Edge Function deployed to Dev; frontend integration committed on `feat/server-authoritative-rewards-20261107`. SQL assertions, synthetic Auth bootstrap, security advisor and GitHub source checks passed as recorded in the companion docs.
- Still pending: authenticated browser reward-flow tests, retry/idempotency/account-switch runtime tests, and Android Chrome/Samsung Internet regression.
- The preview-to-Dev routing correction is on the audit branch. The exact audit preview alias recorded in the handover is `https://pylearn-git-audit-reward-integrity-pha-4fbac1-yabu528s-projects.vercel.app/`. Do not use the GitHub Pages production site for development signup testing.
- SMTP: user previously reported saving dedicated Gmail SMTP in Pylearn-Dev with sender name `PyLearn`, host `smtp.gmail.com`, port `465`, full dedicated Gmail address as username and sender address, and a Google App Password. Auth logs later showed Gmail `535 5.7.8 Username and Password not accepted`; the actual saved fields cannot be independently read with the currently exposed Supabase connector.
- Most recent user clarification: the earlier App Password was revoked and a new one generated. Remove Google's display spaces so the password is entered as one continuous string in the Pylearn-Dev SMTP password field. The user has not yet confirmed in the latest checkpoint that this new password was saved there.
- Do not change port 465 solely because there is no separate TLS selector: Gmail port 465 uses implicit SSL/TLS. Do not run another signup until the user confirms the new App Password has been privately entered and saved in Pylearn-Dev.
- After that confirmation, perform only one controlled signup from the audit preview and immediately inspect Pylearn-Dev Auth logs. A UI message or HTTP 200 alone is not proof of email delivery; the user must confirm actual receipt and the sender/link must be checked.
- Email OTP/branding research is historical and contains evolving decisions. The later clarification removed the signup-only OTP restriction; do not revive earlier superseded signup-only requirements. The dedicated Gmail sender route was approved for Dev testing, but public delivery and actual visible sender branding remain unverified.

### Work performed in this new conversation
- Located the canonical file on `audit/reward-integrity-phase1-20261107`.
- Read the entire canonical handover and both companion reward-integrity documents in full.
- No application source, Supabase setting, database row, Edge Function, Gmail account, Vercel setting, deployment or production resource was changed during this read/recovery.
- No signup or SMTP test was run in this conversation.
- This entry records continuity recovery only; it does not claim SMTP or reward-flow completion.

### Exact continuation step
Wait for the user to confirm that the newly generated Google App Password has been entered into the Pylearn-Dev SMTP password field as a continuous string with display spaces removed and that the settings are saved. Then run one controlled audit-preview signup and inspect the matching Dev Auth log before deciding whether any further action is needed.

### Traceability
| Task ID | Work | Branch/environment | Commit message | Commit SHA | Blob SHA / verification |
|---|---|---|---|---|---|
| HANDOVER-READ-20261111-NEWCHAT | Fetch and read the complete canonical handover | `audit/reward-integrity-phase1-20261107` | Read-only before this checkpoint | No source commit | Starting blob `4df1f962f895c4b2f8bef10cdd00dccb2a8d5d00`; complete lines 1–1934 read |
| REWARD-DOCS-READ-20261111 | Read companion design and contract in full | `feat/server-authoritative-rewards-20261107` | Read-only | No source commit | Design blob `6b6e31e18ea25a8e8ab644083d3a7d4607c782fe`; contract blob `c2af4f92fff34c2a09a23f9592c44df2dd9e153e` |
| SMTP-NEW-APP-PASSWORD-20261111 | Continue Dev SMTP verification using the replacement App Password | Pylearn-Dev only | No code commit planned | PENDING — awaiting user's confirmation that the new password was privately saved | No signup/test performed in this conversation |
| REWARD-E2E-19 | Authenticated reward end-to-end tests | Feature preview + Pylearn-Dev | `test(rewards): verify authenticated learning reward flow` | PENDING | Not run || MOBILE-REGRESSION-20 | Android Chrome and Samsung Internet regression | Preview only | `test(mobile): verify preview auth and learning sync` | PENDING | Not run |
| PROD-REVIEW-21 | Separate production rollout review | Production | No production change planned | PENDING — explicit approval required | Not authorized |


## Session record — SMTP App Password correction and preview-test readiness (2026-11-11)

### User's latest correction
The user corrected the previous App Password history:
- The older Google App Password was **not revoked** and remains the older credential.
- The user generated a newer App Password and then **revoked that newer App Password**.
- The user followed the prior instruction to remove Google's display-grouping spaces and reports that they saved the SMTP settings in Supabase.
- The user now wants to proceed with a preview test.

### Important credential-state clarification
The user has not yet explicitly identified which credential was entered into the Supabase SMTP password field when saving the settings. Because the newly generated password was revoked, it must not be assumed to be valid. The older password was not revoked, but it must not be assumed to be the one saved in Supabase. The only safe next step is to confirm, without revealing the secret, that the password currently saved in Pylearn-Dev is the older, still-active App Password (entered as one continuous string with display spaces removed). Do not ask the user to paste or show any password.

### Evidence and interpretation
- This is a user-reported correction; the assistant has not independently inspected the Google App Password page or the stored Supabase SMTP password (the exposed connector does not reveal the secret).
- No new signup attempt, SMTP send, Auth log inspection or email-receipt test has been performed after this correction.
- The prior confirmed Dev Auth log still showed Gmail SMTP error `535 5.7.8 Username and Password not accepted` for the earlier test. That result predates the latest reported Supabase save and does not determine whether the currently saved active credential is correct.
- A successful settings-save action alone does not establish SMTP authentication or email delivery.

### Exact next action — one confirmation before testing
Ask the user only this: **When you saved the Supabase SMTP settings, did you enter the older App Password that is still active (not the newer one you revoked), with the display spaces removed?**
- If yes: perform one controlled signup from the audit preview and immediately inspect the matching Pylearn-Dev Auth log.
- If no or uncertain: stop before signup; have the user privately enter the older still-active App Password as one continuous string, save Pylearn-Dev SMTP settings, and then confirm.
- Do not run repeated signup attempts. Do not alter SMTP host, port or TLS settings speculatively.
- Do not use production Supabase or the production GitHub Pages site for this test.

### Scope and files
- Repository: `YAbu528/Pylearn`
- Branch: `audit/reward-integrity-phase1-20261107`
- Canonical file: `docs/PYLEARN_WEAKNESSES_UPDATED.md`
- SMTP target: Pylearn-Dev project ref `rhtfripfqwccbhcwgoxy` (Free plan).
- Production project ref `vzgbxoxscmlmacxciwze` remains untouched.
- No application source, Supabase setting, database row, Edge Function, Gmail account, Vercel deployment or paid resource was changed by the assistant in this step.
- No secret is recorded here.

### Traceability for this documentation update
- Starting canonical blob fetched immediately before write: `5b264d0ba99c649aaa516dc1963f6886436945df`.
- Commit message: `docs: correct Gmail app password history and preview gate`.
- Commit SHA: PENDING — populate from GitHub write response.
- New blob SHA: PENDING — populate from GitHub write response.
- Independent same-branch/same-path re-fetch: PENDING — must match the write response blob SHA exactly before reporting this checkpoint as saved.


### Follow-up traceability — SMTP App Password correction record
The preceding record was independently re-fetched from the same repository, branch and path. The fetched blob SHA exactly matched the GitHub write response, and the new section was present.
- Repository: `YAbu528/Pylearn`
- Branch: `audit/reward-integrity-phase1-20261107`
- Path: `docs/PYLEARN_WEAKNESSES_UPDATED.md`
- Main record commit SHA: `91b2fa2cbfa983d2ea44d340aa53df0613107b5a`
- Main record blob SHA: `528200c1a6a89b6a5b2148170b8c5d591984b31e`
- Verification: exact blob match and section presence confirmed.
- This traceability follow-up records identifiers only; it makes no application or SMTP configuration change.


## Session record — active App Password confirmed; preview prepared; evidence-ledger rule clarified (2026-11-11)

### User confirmation and permanent documentation instruction
The user confirmed that the SMTP password saved in Pylearn-Dev is the **older Google App Password that remains active**, not the newer App Password that was revoked. The active password was entered as one continuous string with Google's display-grouping spaces removed, and the user reports that the Supabase SMTP settings were saved.

The user also clarified a permanent documentation requirement: Git commit SHAs and content blob SHAs must never be dumped into a detached list as if the codes alone were the record. Each identifier must be attached directly to an explanation of the specific action/change it evidences, what was done, the outcome, and what the identifier proves. The document must explain the event first and use the commit/blob identifiers as traceability evidence for that event. This instruction is mandatory for every future checkpoint and every new ChatGPT conversation. A new chat must understand the chronological work and evidence from the explanations, not merely inherit a pile of hashes.

### Credential state — corrected and confirmed by user
- The older App Password was **not revoked**.
- The newer App Password was created and subsequently **revoked**.
- The user confirms that the still-active older App Password is the one saved in Pylearn-Dev SMTP settings.
- The user confirms that the displayed spaces were removed before saving.
- No password or secret was shared with the assistant or written into GitHub.
- This is user-reported confirmation. The Supabase connector cannot reveal the stored SMTP secret, so the assistant cannot independently inspect which password bytes are saved.
- The previous Gmail 535 errors occurred before this latest confirmation/save and must not be treated as a test of the newly confirmed saved state.

### Preview preparation — inspections and findings
The assistant prepared the existing audit preview for the next controlled user test; no new deployment or application source change was necessary.

1. **Pylearn-Dev project health:** read-only project lookup returned project ref `rhtfripfqwccbhcwgoxy`, name `Pylearn-Dev`, region `eu-west-1`, status `ACTIVE_HEALTHY`. The project URL lookup returned `https://rhtfripfqwccbhcwgoxy.supabase.co`. This verifies the intended development project is available; it does not verify SMTP.
2. **Vercel preview deployment:** read-only deployment lookup for the known audit alias returned deployment ID `dpl_FGaN18zcM9xDAhhgWevH71phPxbd`, state `READY`, and alias `pylearn-git-audit-reward-integrity-pha-4fbac1-yabu528s-projects.vercel.app`. Its Git metadata identifies branch `audit/reward-integrity-phase1-20261107` and commit `5e0fb1b5e2ceef723518522aeb20cb437aaff115`. That commit is the documentation traceability follow-up, not a new application-code change; deployment readiness confirms a READY preview deployment exists, not that signup/email works.
3. **Preview-to-Dev routing source inspection:** fetched `script.js` from the audit branch. Its blob SHA was `6f5ba7dabdf679e98ff96d0af74b05be52ff24fb`. The inspected source uses `window.location.hostname.endsWith(".vercel.app")` to select Pylearn-Dev URL `https://rhtfripfqwccbhcwgoxy.supabase.co` and its publishable key on Vercel preview hosts; non-preview hosts select production. The signup call sets `emailRedirectTo` to the current preview origin plus pathname. This is source inspection of the branch, not a fresh browser runtime test of the deployed script.
4. **Auth redirect allowlist:** the prior handover records that the user previously added this audit alias to Pylearn-Dev Auth Redirect URLs. The current Supabase connector does not expose a read-back operation for the Auth redirect allowlist, so this setting remains user-reported rather than independently verified.
5. **Previous Auth failure baseline:** a read-only Auth log query against Pylearn-Dev returned the prior 2026-11-11 01:40:44 UTC signup event from the audit preview: `user_confirmation_requested`, HTTP 500, Gmail SMTP `535 5.7.8 Username and Password not accepted`. Earlier 01:12 UTC attempts also returned 535. These events predate the user's latest confirmation that the still-active older password (without display spaces) was saved. They are historical failure evidence, not a result of the new state. The log output contained personal email identifiers; they are intentionally omitted from this document.
6. **Log-query attempt:** an initial read-only query selected a nonexistent `status` column and failed with `Field "status" does not exist`. The query was corrected to select `timestamp`, `event_message`, and `log_attributes`, which successfully returned the historical Auth events above. No database writes were made.

### Exact preview link and controlled next test
Preview URL:
`https://pylearn-git-audit-reward-integrity-pha-4fbac1-yabu528s-projects.vercel.app/`

The preview is prepared and its Vercel deployment is READY. The next step is one controlled signup by the user from this preview, using a development-only test account/address they control (not an existing production account). The user should submit one signup attempt only, then tell the assistant the approximate local time it was submitted. The assistant will immediately query Pylearn-Dev Auth logs for the matching event and distinguish:
- Auth signup request accepted by the API,
- SMTP authentication/send attempt,
- actual email received by the user,
- confirmation-link destination and successful confirmation.

A UI success message, HTTP 200, or log entry alone does not prove actual email receipt. The user must confirm whether the email arrived (Inbox and Spam) and whether the confirmation link returns to the audit preview. If the log shows another Gmail 535, stop further signup attempts and diagnose; do not keep retrying or change host/port/TLS speculatively.

### Scope and what was not changed
- Environment inspected: Pylearn-Dev only, ref `rhtfripfqwccbhcwgoxy`, Free plan.
- Production project `vzgbxoxscmlmacxciwze` was not changed or used for signup.
- No application source, database schema/data, Edge Function, SMTP setting, Gmail account, Vercel project setting, deployment configuration, or paid resource was modified by the assistant during preview preparation.
- No new signup was submitted by the assistant.
- The preview's current READY deployment was already present; no fresh deployment was triggered.

### Evidence ledger — identifiers tied to what they prove
- The user's correction and evidence-ledger instruction are recorded in this section; the documentation write is committed as `91b2fa2cbfa983d2ea44d340aa53df0613107b5a`, producing blob `528200c1a6a89b6a5b2148170b8c5d591984b31e`. Those identifiers evidence the previous App Password-history correction and the standing rule about explaining each hash. This current record will be attached to its own commit/blob in the follow-up traceability entry below.
- The source-inspected audit-branch `script.js` blob `6f5ba7dabdf679e98ff96d0af74b05be52ff24fb` is the exact file version used to verify preview-vs-production project selection and the dynamic signup redirect.
- The READY Vercel deployment ID `dpl_FGaN18zcM9xDAhhgWevH71phPxbd` is associated with branch `audit/reward-integrity-phase1-20261107`, commit `5e0fb1b5e2ceef723518522aeb20cb437aaff115`, and the audit preview alias above. This proves deployment readiness and branch association, not email delivery.
- The Pylearn-Dev Auth log event at `2026-11-11T01:40:44Z` is evidence of the prior Gmail 535 failure before the latest credential confirmation; it is not evidence about the newly saved state.
- The commit/blob for this new record and its independent re-fetch verification are attached below after the write completes.

### Continuity instructions for the next chat
1. Read this complete canonical document before asking for project history.
2. Preserve the user's evidence-ledger rule: explain each action, failure, decision, or test in context and attach the commit/blob identifiers to the explanation they evidence. Never present bare hashes as a substitute for the record.
3. Use the exact audit preview link above and Pylearn-Dev only for the next signup.
4. Wait for the user's report that the one signup attempt was submitted; then inspect the matching Auth log. Do not assume success.
5. Keep production untouched and do not introduce paid services.


### Traceability — preview preparation and evidence-ledger instruction
The session record above was appended to explain the user's corrected credential history, the user's permanent instruction that hashes must substantiate explanations, and the actual preview-preparation inspections. GitHub committed that full explanation as commit `fdedf11724f891e4bfc9035bbb04c110eb72464e`, creating canonical-file blob `20df67e82e0ed0390050560076c6de05b980588c`. The same branch/path was then fetched again; the fetched blob exactly matched `20df67e82e0ed0390050560076c6de05b980588c`, confirming the complete record was saved. These identifiers evidence the complete session record above, not just a standalone code-only checkpoint.
- Repository: `YAbu528/Pylearn`
- Branch: `audit/reward-integrity-phase1-20261107`
- Path: `docs/PYLEARN_WEAKNESSES_UPDATED.md`
- Record commit: `fdedf11724f891e4bfc9035bbb04c110eb72464e`
- Record blob: `20df67e82e0ed0390050560076c6de05b980588c`
- Independent same-path re-fetch: exact blob match; new section present.


### Post-checkpoint deployment refresh — latest branch alias verified READY
After the documentation record and its traceability follow-up were committed, the audit preview alias was looked up again to ensure it had not become stale during the writes. Vercel returned the same branch alias `pylearn-git-audit-reward-integrity-pha-4fbac1-yabu528s-projects.vercel.app`, with deployment ID `dpl_HXU4gjJxVJLYMYeYuzM6GvFtG4rr`, state `READY`, and Git branch `audit/reward-integrity-phase1-20261107`. The deployment metadata points to documentation-record commit `fdedf11724f891e4bfc9035bbb04c110eb72464e`; the deployment is therefore current with the latest canonical documentation record. This verifies the branch alias is available and READY after the checkpoint writes. It does not test signup, SMTP authentication, email delivery, or the deployed app's runtime behavior.


### Traceability — final READY preview refresh inspection
The post-checkpoint deployment lookup described immediately above returned deployment `dpl_HXU4gjJxVJLYMYeYuzM6GvFtG4rr` in READY state for the stable audit branch alias and linked it to documentation record commit `fdedf11724f891e4bfc9035bbb04c110eb72464e`. This follow-up attaches the deployment observation to the canonical history. GitHub saved that explanation in commit `8d6ba4579f8a4f47fb12a9b59377ce9119b4b192`, creating blob `6dd1336a7b282923d445ffe5f0ff572305a24e32`; a same-branch/same-path re-fetch returned the exact same blob SHA, verifying that this deployment refresh evidence is preserved.

## Session record — controlled SMTP signup still rejected by Gmail (2026-11-11)

### User-reported test
- The user submitted the single requested controlled signup from the audit preview and reported local Ethiopia time **22:23** with UI error: **“Error sending confirmation link”**.
- The test target was Pylearn-Dev (project ref rhtfripfqwccbhcwgoxy), not production.
- The user had previously confirmed that the older, still-active Google App Password (not the newer revoked one) was saved in Pylearn-Dev, with Google's display spaces removed. That credential state remains user-reported; the connector cannot reveal the saved secret.

### Matching server-side evidence
A read-only query of Pylearn-Dev Auth logs for 2026-11-11 19:15–19:35 UTC found one matching user_confirmation_requested event at **2026-11-11T19:22:59Z** (22:22:59 Ethiopia time), on POST /signup, with the audit preview as referer. The Auth request completed with **HTTP 500** and error code unexpected_failure. The nested SMTP error is Gmail **535 5.7.8 “Username and Password not accepted”**. This is a direct match for the user's 22:23 UI failure.

### Interpretation and next action
- This confirms the failure occurs while Supabase Auth attempts to send the confirmation email through Gmail SMTP; the request does not reach successful confirmation-email sending.
- The saved credential was reported as active and correctly de-spaced, but Gmail still rejects SMTP authentication. Therefore we must not claim the App Password works, that the email was delivered, or that the confirmation redirect was tested.
- **Stop further signup attempts for now.** Repeated attempts will not help and may trigger account/provider limits.
- Do not change the SMTP port, host, TLS mode, sender identity, or production settings speculatively. Do not ask the user to paste the App Password.
- Next diagnosis should be read-only and evidence-led: privately verify that the exact Google account owning the active App Password is the same dedicated Gmail address configured as the SMTP username; check Google's account security that the App Password remains present/active and whether the account has a security restriction. Do not share secrets or screenshots containing secrets. If account/credential alignment is confirmed and Gmail continues to reject it, check current official Google SMTP/App Password requirements before any configuration change.
- Production Supabase project vzgbxoxscmlmacxciwze remains untouched. No source, database, Edge Function, SMTP setting, Gmail account, Vercel configuration, or paid resource was changed by the assistant during this diagnosis.

### Traceability — controlled signup failure
This record documents the user's reported UI error and the matching Pylearn-Dev Auth log evidence at 19:22:59Z. The Git commit and resulting blob identifiers will be attached to this explanation in the immediate traceability follow-up after an independent same-branch/same-path re-fetch.


### Traceability — controlled signup failure record
The preceding session record preserves the exact user-visible signup error and the matching server-side Gmail 535 rejection from Pylearn-Dev. GitHub saved that explanation on branch audit/reward-integrity-phase1-20261107 as commit 285d35cc6eded0d65782d4fdadb94dbe9ba14a49, producing canonical document blob fc6d6fd97578420c68af587daea169c2ef74a84e. An independent fetch of the same repository, branch and path returned the exact same blob SHA and confirmed the section was present. These identifiers therefore evidence the saved failure record and its verified persistence; they do not imply that SMTP was repaired or that an email was delivered.

## Session record — Supabase Gmail-provider warning reviewed; account alignment confirmed (2026-11-11)

### Screenshot evidence and user clarification
- The user supplied a screenshot of Pylearn-Dev Authentication SMTP settings. Visible fields include sender name PyLearn, SMTP host smtp.gmail.com, and port 465. A Supabase warning beneath the host says the entered SMTP provider is designed for personal rather than transactional email and that email deliverability may be impacted.
- The user explicitly confirmed that the SMTP sender email and SMTP username are the same Gmail address, and that the App Password was generated while signed into that same Google account. This is user-reported confirmation; no email addresses or secrets are copied into this record.
- The screenshot does not expose the SMTP username, sender email, password, or all remaining SMTP fields, so those values have not been independently read back.

### Technical interpretation
- The Supabase warning is a **provider suitability/deliverability warning**, not an SMTP credential-validation error. It warns that a personal Gmail account is not designed as a transactional email service and may have deliverability, sending-volume, or policy limitations.
- The warning does **not**, by itself, explain the exact observed Gmail response **535 5.7.8 Username and Password not accepted**. That response is an SMTP authentication rejection, which occurs before a confirmation email can be successfully sent. The warning may become relevant later if authentication succeeds but messages are delayed, filtered, rate-limited, or rejected for sender/deliverability reasons.
- The earlier matching Pylearn-Dev Auth event at 2026-11-11T19:22:59Z remains the decisive evidence for this attempt: POST /signup returned HTTP 500 because Gmail SMTP returned 535 5.7.8. No email receipt or confirmation-link redirect was established.
- Since the user has now confirmed the account/username/sender alignment, that mismatch is no longer the leading explanation. The remaining SMTP authentication problem is unresolved; do not claim the App Password is invalid or expired without evidence.

### Decision and safe next step
- Do not keep retrying signup. Do not change host, port 465, TLS mode, sender identity, or production configuration speculatively.
- The Gmail personal-provider warning is a longer-term suitability concern. For a public transactional signup system, a dedicated transactional email provider is generally more appropriate, but any provider choice must be free, compatible with the user's budget, and explicitly approved before setup. Do not create a paid account or enable billing.
- Continue diagnosing Gmail's 535 response using official current provider guidance and read-only checks before changing settings. Never request or store the App Password.
- Pylearn-Dev remains the only test target; production project vzgbxoxscmlmacxciwze remains untouched. No SMTP setting, source code, database, Edge Function, Gmail account, Vercel configuration, or paid resource was changed during this review.

### Traceability — warning and account-alignment review
This record preserves the screenshot's visible warning, the user's confirmation of sender/username/account alignment, and the distinction between provider deliverability suitability and the logged SMTP 535 authentication failure. Commit/blob identifiers and independent fetch verification will be attached in the follow-up traceability entry.

### Traceability — SMTP warning and account-alignment record
The preceding session record documents the user's screenshot and confirms the warning is distinct from the SMTP authentication rejection, while preserving the user's confirmation that sender address, SMTP username and App Password Google account align. GitHub saved that explanation on branch audit/reward-integrity-phase1-20261107 as commit aa35a2a5c2aa80d08157143574127bd741d1038e, producing blob 070322e0947f881aef4bf5581a0429ee6775cff3. An independent fetch of the same path and branch returned the exact same blob SHA and confirmed the section was present. These identifiers evidence the saved analysis and its verified persistence; they do not indicate that SMTP authentication has been fixed.

## Decision record — recommended next path for signup email (2026-11-11)

### Evidence reviewed
- Pylearn-Dev Auth log for the controlled preview signup at 2026-11-11T19:22:59Z returned HTTP 500 with Gmail SMTP 535 5.7.8 Username and Password not accepted.
- User screenshot shows Supabase's warning that smtp.gmail.com is a personal-email provider rather than a transactional-email provider; visible settings include host smtp.gmail.com and port 465.
- User confirms sender address and SMTP username are the same and the active App Password was generated in that same Google account.
- Current Google documentation categorizes 535 5.7.8/5.7.80 as username/password not accepted; this is distinct from later-stage delivery/reputation errors. Current Supabase Knowledge Base article 'Using Google SMTP with Supabase Custom SMTP' (updated 2026-11-04) describes its tested Google SMTP setup using a Google Workspace admin account, sender and SMTP username matching that admin account, and an App Password. The user's screenshot warning indicates their present Gmail route is not recommended for transactional delivery.

### Recommended next steps — do not retry signup yet
1. Pause further signup attempts and preserve the current Pylearn-Dev settings as evidence. Do not change production.
2. Establish one missing fact without exposing private details: is the configured sender a personal consumer Gmail account, or a Google Workspace mailbox managed under a domain? The Supabase Google SMTP troubleshooting article specifically documents a Workspace-admin setup; the personal Gmail warning means this distinction matters.
3. If it is a personal consumer Gmail account, stop investing more attempts in this route. Recommend moving Dev email testing to a genuinely free transactional SMTP provider, but first compare current free-tier eligibility, domain-verification requirements, sending limits, and whether a custom domain is required. Do not create an account, add a card, verify a domain, or incur any cost without the user's explicit approval. No provider selected yet.
4. If it is a Google Workspace mailbox, do one read-only check against the current official Google/Supabase requirements and the exact Workspace admin identity before considering a single controlled configuration correction. Do not rotate or paste secrets, and do not change port/TLS speculatively.
5. Once a supported provider is configured on Pylearn-Dev only, run exactly one controlled signup, inspect the matching Auth log, then separately confirm inbox receipt and the confirmation redirect. A successful API response alone is not proof of receipt.

### Why this is the recommendation
The Supabase warning is about provider suitability and deliverability; it does not itself cause Gmail's observed 535 authentication rejection. The user's account-alignment confirmation reduces the likelihood of a simple username mismatch, but it does not prove that the credential is accepted by Gmail. Supabase's current Google SMTP troubleshooting notes a Workspace-admin setup, while the dashboard warns against personal Gmail for transactional email. Therefore the next efficient decision is to establish account type and avoid repeated blind retries.

### Scope and safety
- Pylearn-Dev only; production project vzgbxoxscmlmacxciwze remains untouched.
- No signup retry, SMTP configuration change, provider account creation, domain purchase/verification, source change, database write, or paid resource was used for this recommendation.
- No password, App Password, OTP, or private email address is stored here.

### Traceability — recommended signup-email path
The decision record above ties the recommendation to the 22:23 Ethiopia-time Gmail 535 signup failure, the user's screenshot, their confirmation of sender/username account alignment, and current Google/Supabase guidance. GitHub saved the explanation on branch audit/reward-integrity-phase1-20261107 as commit 0779b960e3052913344e570f8b46e9e00679d791, producing document blob 54b555c0df5ae442b2f71c46eb9c97f8ded02b06. An independent fetch of the same repository, branch and path returned the exact same blob SHA and confirmed the decision section is present. This records a recommendation only; no provider or SMTP setting was changed.

## Session record — personal Gmail confirmed; project-memory documentation requirement (2026-11-11)

### User clarification
- The user explicitly confirmed the SMTP account is a normal personal Gmail account, not Google Workspace.
- This settles the account-type question. The existing Gmail SMTP route should not be treated as the recommended long-term transactional email solution for PyLearn.
- The user also explicitly requested that the canonical document preserve literally every conversation and act as ChatGPT's memory for the project.

### Documentation continuity commitment and limits
- Treat docs/PYLEARN_WEAKNESSES_UPDATED.md on the audit branch as the canonical **PyLearn project continuity record**. For every substantive project exchange, preserve the user's requirements and clarifications, decisions, proposed and rejected approaches, actions taken, failures, test evidence, outcomes, unresolved questions, and next steps. Include enough context that a new assistant session can resume without asking the user to repeat established project history.
- Keep entries chronological and structured. Distinguish user-reported facts from independently verified connector/log/source evidence, and distinguish recommendations from approved actions. Attach Git commit/blob identifiers to the specific explanation they evidence; independently re-fetch and verify each write and its traceability follow-up.
- Do not claim that the document can contain every word of every ChatGPT conversation verbatim or function as ChatGPT's actual internal/global Memory. It is an external project handover record and may summarize routine wording rather than transcribe every message. If the user needs exact verbatim preservation of a particular exchange, explicitly identify and append that transcript when available and requested.
- Never store passwords, App Passwords, API keys, service-role keys, OTPs, recovery codes, or other secrets. Avoid storing full personal email addresses or unnecessary personal information. Record safe configuration facts and evidence without secret values.
- The canonical document supplements rather than replaces ChatGPT's own Memory or the source repository. At the start of future PyLearn sessions, read the latest complete canonical file before continuing.

### SMTP decision after personal-account confirmation
- The user's personal Gmail account and its App Password are not a suitable foundation to rely on for public transactional signup email. The observed Gmail 535 5.7.8 rejection remains an authentication failure; the Supabase warning is a separate provider-suitability/deliverability warning.
- Supabase's current documentation says its built-in email service is limited to pre-authorized team addresses and currently 2 messages/hour, so it is not a replacement for public signup email. It can be used only for limited internal/dev exploration, not as a public signup solution.
- Resend currently advertises a free tier of 3,000 emails/month and 100/day, but sending requires a verified sending domain and DNS control. Therefore it is not yet an actionable solution unless the user already has access to a domain they can configure. Do not purchase a domain, register a paid service, add a payment card, or enable billing. Confirm current terms before setup.
- Recommended next step: ask whether the user already owns or has legitimate DNS-management access to any domain (including an existing project/domain), without suggesting a purchase. If yes, evaluate whether a free provider can use it. If no, investigate safe no-cost alternatives and their limitations before recommending a path; do not disable email confirmation or weaken account security just to bypass SMTP.

### Current state and scope
- Pylearn-Dev remains the only test environment. Production project vzgbxoxscmlmacxciwze remains untouched.
- No new signup attempts, SMTP changes, provider account creation, domain purchase, DNS change, source modification, database write, or paid resource was used in this exchange.
- The current personal Gmail App Password must remain private; no secret value is recorded.

### Traceability — personal Gmail and project-memory requirement
The preceding record captures the user's explicit confirmation that the SMTP account is personal Gmail, the user's request for the canonical document to serve as the durable PyLearn project continuity record, the limits on verbatim/global-memory claims, and the next no-cost email-provider decision. GitHub saved that explanation on branch audit/reward-integrity-phase1-20261107 as commit 8bfa52148bfeb6ab3c0652d54202fc796f54c2c0, producing blob d0970ea1d1f0894bc56f5096ffc68c46eb0b249b. An independent fetch of the same repository, branch and path returned the exact same blob SHA and confirmed the record was present. This verifies persistence of the project record; it does not make the document ChatGPT's internal Memory or mean every conversation word is transcribed verbatim.

## Correction and decision — no custom domain/DNS access was already established (2026-11-11)

### User correction and prior-context recovery
- The user is correct: on 2026-11-09 they had already explicitly stated that they do not own or have access to DNS settings or any custom domain. They also approved a dedicated PyLearn Gmail sender, no custom domain, and no paid service. The assistant failed to carry this binding constraint forward and asked the same domain-ownership question again on 2026-11-11. Apologize and do not ask this again unless the user later changes the constraint.
- Current hard constraints: no custom domain, no DNS access, no paid service, no card/billing activation, no production changes. The user wants a fast, practical solution rather than repeated questions or lengthy provider discussion.

### Re-evaluation of provider options under the actual constraints
- Resend is not actionable because its sending-domain verification requires domain ownership/DNS control; do not recommend it again unless the user obtains domain access.
- Brevo's current documentation says domain authentication is required for Gmail/Yahoo/Microsoft sender requirements and cannot authenticate a free Gmail domain. Not suitable for this no-domain setup.
- SMTP2GO advertises a free 1,000-email/month tier and supports single-sender verification in some cases, but its current signup documentation says Gmail/Outlook/Yahoo shared-domain addresses cannot be used to register and requires a work/domain-based address. It is therefore not a reliable eligible route for this user; do not send the user to sign up for it.
- Supabase's default email service sends only to organization team-member addresses and is currently limited to 2 emails/hour. It is useful for limited internal testing only, not public PyLearn signup.
- Therefore, based on current verified provider requirements, no suitable public transactional-email provider has yet been established that satisfies all three constraints: free, no custom domain/DNS, and public-recipient signup confirmation. Do not pretend one has been found.

### Recommended fastest path
- Do not create another provider account or repeat signup attempts yet. Keep the existing dedicated personal Gmail route as the only already-configured no-domain/no-paid candidate while diagnosing the observed SMTP authentication rejection; the user has already confirmed the sender address, SMTP username, and Google account that generated the active App Password all match.
- The server log's Gmail 535 5.7.8 is an authentication failure. Google's official SMTP error table identifies 535 5.7.80 as Username and Password not accepted; this is distinct from the 534 5.7.90 response indicating an application-specific password is required. The user has already supplied an App Password, so do not ask them to regenerate one or repeat account-alignment checks without new evidence.
- The next assistant action should be a focused, read-only technical review of the exact Pylearn-Dev SMTP field configuration and relevant Supabase/Gmail official troubleshooting, without exposing or requesting the secret. The connector cannot read the saved SMTP password; be explicit about that limitation. Only propose a single change if a specific mismatch is found. If no supported fix can be established, preserve working Google/Microsoft/GitHub OAuth sign-in and explain that public email/password signup confirmation remains blocked under current no-domain/no-paid constraints rather than weakening verification or security.
- Never turn off email confirmation, bypass verification, or introduce an insecure client-side confirmation mechanism merely to make signup appear to work.

### Evidence and references reviewed
- Supabase Custom SMTP documentation: https://supabase.com/docs/guides/auth/auth-smtp — default mail service is team-address-only, best-effort, currently 2 messages/hour.
- Supabase Auth testing-flow documentation: https://supabase.com/docs/guides/auth/testing-auth-flows — confirms the default hosted email service restrictions.
- Google Gmail SMTP error codes: https://support.google.com/mail/answer/3726730 — identifies 535 5.7.80 as username/password not accepted and 534 5.7.90 as application-specific password required.
- Brevo domain-authentication FAQ: https://help.brevo.com/hc/en-us/articles/17286219877778-FAQs-About-domain-authentication-Brevo-code-DKIM-DMARC — personal Gmail domains cannot be authenticated as owned sender domains.
- SMTP2GO free plan and signup requirements: https://support.smtp2go.com/hc/en-gb/articles/223087947-Free-Plan and https://support.smtp2go.com/hc/en-gb/articles/12922807451289-Migrating-to-SMTP2GO-FAQ — free quota exists, but Gmail shared-domain addresses are not accepted for signup.

### Scope
- This was research and documentation only. No signup was retried; no SMTP fields, project settings, source, database, Edge Function, Gmail account, Vercel configuration, or production resource was changed. No provider account was created and no paid resource was used.

### Traceability — corrected no-domain constraint and provider decision
This record corrects the assistant's repeated domain question by restoring the user's already-stated 2026-11-09 constraint: no custom domain or DNS access, no paid service, and a dedicated PyLearn Gmail sender. It records the current provider eligibility checks and the recommendation not to create accounts or weaken email verification. GitHub saved the explanation on branch audit/reward-integrity-phase1-20261107 as commit 257a1b237c38f0a89fa2e49fd6822dbfb066b5ab, producing blob 7c025d56b5e3780d7b4fa66419b76133f618f94c. An independent fetch of the same repository, branch and path returned the exact same blob SHA and confirmed the correction is present. These identifiers evidence the saved correction and decision; no configuration or application change was made.

## Technical review — Gmail SMTP field evidence and next diagnostic (2026-11-11)

### Read-only project inspection
- Re-fetched the canonical project document before work; starting blob was e4b35aeb3033772c31176f3d1c39c3d2a9a75c4c.
- Read-only Supabase project inspection confirms Pylearn-Dev project rhtfripfqwccbhcwgoxy is ACTIVE_HEALTHY in eu-west-1. This confirms project health, not SMTP credential validity.
- The Supabase connector exposes project metadata and logs but does not expose the saved Custom SMTP username/password or all Auth SMTP dashboard settings. The password is intentionally not retrieved or recorded.

### Configuration facts that can be established
- User screenshot visibly shows SMTP host smtp.gmail.com, port 465, and sender name PyLearn.
- User separately confirmed sender email and SMTP username are identical, and the App Password was generated from that same personal Google account.
- Google documents smtp.gmail.com port 465 with implicit SSL/TLS and port 587 with STARTTLS. Therefore the visible host and port are valid documented settings; there is no evidence-based reason to change 465 to 587.
- Supabase's current Google SMTP troubleshooting article (updated 2026-11-04) describes a tested Workspace-admin setup and recommends an App Password. That article is specifically Workspace-oriented and does not establish support/reliability for a personal Gmail account. Supabase's dashboard warning separately cautions that personal Gmail is not intended for transactional email.
- Google's official SMTP error table identifies 535 5.7.80 as 'Username and Password not accepted'; 534 5.7.90 is the distinct 'Application-specific password required' response. Our captured error was 535 5.7.8 (same 535 username/password rejection family), not a TLS negotiation error.

### Most relevant remaining check
- Google states that changing the primary Google Account password revokes all App Passwords. This is a concrete way an App Password that was once active can become invalid without a username mismatch.
- Next ask only whether the user changed their main Google Account password at any time after creating the older App Password currently saved in Pylearn-Dev. Do not ask them to reveal any password or repeat the already-confirmed account alignment.
- If the Google Account password was changed afterward, the older App Password is no longer valid; only then discuss replacing it with a newly generated App Password and carefully saving it to Dev. If the Google Account password was not changed, do not immediately generate another one: inspect the saved SMTP password entry privately in Supabase (clear and re-enter only if the user still has the exact active App Password securely available), then make at most one controlled Dev test after agreeing on the step.
- Do not change host or port based on current evidence. Do not retry signup until the diagnostic check is resolved. Never disable email confirmation or weaken account security.

### Sources consulted
- Google Gmail SMTP error codes: https://support.google.com/mail/answer/3726730 — 535 5.7.80 is username/password not accepted; 534 5.7.90 is app-password-required.
- Google IMAP/POP/SMTP settings: https://developers.google.com/workspace/gmail/imap/imap-smtp — smtp.gmail.com uses port 465 implicit SSL/TLS or 587 STARTTLS.
- Google App Password guidance: https://support.google.com/mail/answer/185833 — App Passwords are 16-digit passcodes, require 2-Step Verification, and are revoked when the primary Google Account password changes.
- Supabase Google SMTP troubleshooting: https://supabase.com/kb/troubleshooting/using-google-smtp-with-supabase-custom-smtp-ZZzU4Y — updated 2026-11-04; describes tested Workspace admin email alignment and App Password use.
- Supabase Custom SMTP docs: https://supabase.com/docs/guides/auth/auth-smtp — default mail service is team-address-only and limited, so not a public signup alternative.

### Scope and result
- This was read-only inspection and documentation. No signup retry, SMTP setting change, password rotation, provider account creation, source edit, database write, Edge Function deployment, Vercel change, production action, or paid resource was used.
- Pylearn-Dev remains ACTIVE_HEALTHY. The SMTP authentication failure remains unresolved; the next diagnostic is whether the Google Account password was changed after the saved App Password was generated.

### Traceability — Gmail SMTP technical review
The preceding technical-review record links the read-only Pylearn-Dev project-health check, screenshot-visible smtp.gmail.com:465 settings, user's sender/username alignment confirmation, official Google port and error-code guidance, and the primary-account-password/App-Password revocation rule to the next diagnostic question. GitHub saved this record on branch audit/reward-integrity-phase1-20261107 as commit d4339325535f67574c7a46215e29789aed9a0707, producing blob c1e31d6654825c2a7f51396604078e436946a2b7. An independent fetch of the same repository, branch and path returned the exact same blob SHA and confirmed the section was present. These identifiers verify the saved review; they do not mean SMTP has been repaired or tested again.

## Priority reset — pause email/branding work and resume weakness audit (2026-11-17)

### User decision
- The user explicitly directed that work on PyLearn email branding and the unresolved Gmail SMTP issue be paused. Do not continue SMTP troubleshooting, create an email-branding feature, or introduce another provider/configuration change unless the user explicitly reopens that topic.
- Resume the purpose of this document: identify, prioritize, and address existing PyLearn weaknesses. The user wants focused progress without unnecessary discussion or feature expansion.

### Current highest-priority unfinished weakness
- The server-authoritative reward-integrity implementation is present on the feature branch and integrated into the audit preview source, but authenticated browser end-to-end tests and Android regression are still pending. It must not be called fixed until these tests pass.
- The reward-integrity handover states that production currently had client-writable progress flags trusted by legacy reward paths. Phase 2 was implemented only in isolated Pylearn-Dev and preview; production must remain untouched until explicit review and approval.
- The next workstream is therefore **validate the existing reward-integrity fix in the audit preview**, not add features. Use the user's existing supported sign-in provider (Google, Microsoft or GitHub) rather than creating a new email/password account. Do not ask the user to perform another signup-email test.

### Test sequence to resume
1. Confirm the audit preview still points to Pylearn-Dev and the expected audit branch/deployment before any authenticated test.
2. Test an existing authenticated account in the preview using an already-working OAuth provider. Confirm sign-in, user identity isolation, and dashboard loading.
3. Test quiz validation and server-awarded XP for representative lessons, including a correct answer, incorrect answer, duplicate submission/retry, and lesson completion prerequisite. Verify the server result and Pylearn-Dev rows/logs; do not infer success from UI animation alone.
4. Test supported objective challenge XP only for lessons 2, 6, and 13. Confirm unsupported code/debug/fill challenges do not award authoritative XP.
5. Test forged client fields/legacy progress flags cannot mint XP, duplicate/concurrent submissions are idempotent, and rate limits behave as designed. Use only synthetic/dev test identities and safe test inputs.
6. Run Android Chrome and Samsung Internet checks for sign-in, lesson/quiz/challenge flow, progress sync, reload, sign-out, account switching, and retry queue isolation. The user has Android-only test access.
7. Record every actual result, including failures and browser/device context. Only after all required checks pass should the feature be considered ready for production review; no production rollout is authorized by this plan.

### Current source evidence
- Canonical handover at the start of this priority reset was blob `4904727f9ef22170f99b11dfb8a35494c10bd3d8` on `audit/reward-integrity-phase1-20261107`.
- The server-authoritative design document was re-fetched from `feat/server-authoritative-rewards-20261107` at blob `6b6e31e18ea25a8e8ab644083d3a7d4607c782fe`.
- The detailed reward contract was re-fetched from the same feature branch at blob `c2af4f92fff34c2a09a23f9592c44df2dd9e153e`.
- The audit-branch `script.js` was re-fetched at blob `6f5ba7dabdf679e98ff96d0af74b05be52ff24fb`; source inspection shows the existing preview environment selection and current lesson frontend. This is source inspection, not a runtime browser test.
- Earlier documented Dev SQL, Edge Function, source-check and Vercel preview tests remain historical evidence; they do not substitute for the still-pending authenticated browser and Android tests.

### Scope and guardrails
- No source code, database, Edge Function, SMTP setting, email provider, Vercel setting, or production resource was changed during this priority reset.
- No signup or email test was run. No paid service or resource was used.
- Continue preview-first; test before claiming a fix; preserve accounts, XP, achievements, progress, notes, bookmarks, and cross-device sync; do not alter production without explicit approval.

### Traceability — priority reset to weakness audit
This entry records the user's explicit decision on 2026-11-17 to pause PyLearn email branding/SMTP work and resume the existing weakness audit. It identifies authenticated reward-integrity browser validation and Android regression as the next unfinished workstream, grounded in the freshly re-fetched canonical handover, design, contract, and audit-branch source. GitHub saved the record on branch audit/reward-integrity-phase1-20261107 as commit 3833e973afc6cc9e79b38d2ebad1d3f1531bedbb, producing blob 4cc8eb2e065b7a0a2d308e6411a5f00bd57fa097. An independent fetch of the same path and branch returned the exact same blob SHA and confirmed the section was present. This verifies documentation only; no code or runtime test was changed or performed in this checkpoint.


## Session checkpoint — email/branding work closed; production reward-path inspection resumed (2026-11-17)

### User's explicit direction and documentation requirement
- The user reiterated that **all meaningful PyLearn work must be recorded in this canonical `docs/PYLEARN_WEAKNESSES_UPDATED.md` document**, including the decision to stop email-verification/branding work and return to the weakness audit. This checkpoint records that instruction and the work performed after the priority reset.
- The user explicitly chose to stop pursuing branded signup email and further email-verification/SMTP troubleshooting for now. The previous sections of this document retain the full relevant history: Gmail SMTP setup and authentication failure, provider warning, provider research/constraints, and the decision to pause. Do not restart that work unless the user explicitly asks.
- Active scope is existing weaknesses: inspect, prioritize, document, and fix safely. Avoid adding unrelated features or creating new problems.
- Preserve the mandatory workflow: update this document after meaningful work; fetch the latest file before writing; append rather than replace; verify the saved content and blob SHA after writing; clearly distinguish read-only findings from fixes and tests.

### Read-only production reward-path inspection
Production Supabase project: `vzgbxoxscmlmacxciwze`.

1. **Production Edge Function inventory**
   - `award-learning-reward`: ACTIVE, version 3, `verify_jwt=true`.
   - `award-python-run`: ACTIVE, version 1, `verify_jwt=true`.
   - Development project `rhtfripfqwccbhcwgoxy` has `verify-learning-activity` ACTIVE version 1, `verify_jwt=true`; this newer verifier has not yet been deployed to production.
   - These are read-only deployment inventory observations.

2. **Confirmed production weakness: `award-python-run`**
   - The deployed function validates the bearer token using Supabase Auth `getUser(token)` and derives the user ID from the authenticated account. JWT verification is enabled.
   - After authentication, it directly upserts `{ user_id, achievement_id: "code" }` into `user_achievements` with no server-side Python execution receipt, trusted execution evidence, or other proof that a run occurred.
   - Therefore, any authenticated caller can request this endpoint and obtain the `code` achievement without the server independently verifying a Python run. This is a confirmed evidence-gating weakness from source inspection; it was **not** tested by invoking/exploiting the endpoint.
   - The frontend's prior local `state.runs >= 1` trigger and the Phase 2 removal of the frontend call are already documented above. Do not re-enable this reward until a trustworthy execution-evidence design exists.

3. **Production `award-learning-reward` calls legacy RPC**
   - The deployed function validates the bearer token, derives the user ID from Auth, accepts `lesson_id` and `event_type` from the request body, and calls `public.award_learning_xp` with the authenticated user ID and derived event key.
   - JWT validation and user-ID derivation are useful protections, but the database RPC must independently verify trusted activity evidence. The actual production RPC was therefore inspected read-only before drawing a conclusion.

4. **Actual production RPC definition and permissions**
   - Read-only SQL retrieved `public.award_learning_xp(uuid,text,text,text)`.
   - It is `SECURITY DEFINER`, has an empty `search_path`, and explicitly checks `auth.jwt()->>'role' = 'service_role'`. Those are protections to preserve.
   - EXECUTE grantees reported by PostgreSQL ACL inspection: `postgres` and `service_role`; no `authenticated` or `anon` grantee was reported.
   - It validates event type, numeric lesson-ID format, and that the event key equals `lesson_id:event_type`.
   - **Confirmed core weakness:** before inserting XP, it checks the user's `public.lesson_progress` row and accepts client-writable flags as reward evidence: `quiz_best_score >= 100` for quiz, `completed = true` for lesson, or `challenge_completed = true` for challenge. The RPC does not consult the private server-verified evidence table introduced in Pylearn-Dev.
   - The old RPC awards 15/20/30 XP for quiz/lesson/challenge respectively, deduplicates using `xp_events(user_id,event_key)`, updates `user_stats`, and derives achievements from progress flags. Existing dedupe and account-stat behavior must be preserved when replacing the trust boundary.
   - This confirms the production reward path remains vulnerable to forged client-writable progress flags **if** the authenticated caller can reach the service-role-only Edge Function with chosen lesson/event values. The Edge Function is such a caller and forwards the request values, so the client-to-function-to-RPC path requires correction before production rollout.
   - The fact that direct EXECUTE is limited to service_role does not eliminate this issue: the exposed Edge Function itself is configured to invoke the RPC using its service-role client after authenticating the user.

### Priority and next actions
1. Keep production unchanged. Do not call the reward endpoints, modify the production RPC, deploy functions, or write production data as part of this audit.
2. Compare the production RPC and Edge Function behavior against the already-implemented Pylearn-Dev `verify-learning-activity` contract and atomic private-evidence RPC.
3. Inspect Dev's current RPC definitions and grants alongside production to confirm exact differences, including whether the legacy public RPC fails closed in Dev.
4. Review the `code` achievement path separately. Keep it deferred until a server-verifiable Python execution receipt can be designed without running arbitrary learner code in a privileged function.
5. Maintain preview-first development and Android Chrome/Samsung Internet regression. No production fix is authorized by this inspection.

### Scope and evidence status
- This checkpoint used read-only GitHub file retrieval, read-only Supabase Edge Function listing/source retrieval, and read-only SQL definition/ACL inspection.
- No production or Dev source was changed, no database migration or write was performed, no Edge Function was invoked, no deployment or Vercel setting was changed, no signup/email test was run, and no paid resource was used.
- The SQL output explicitly showed the production RPC definition, `SECURITY DEFINER`, empty search_path, and execute grantees. The deployed function source showed the direct `code` achievement upsert. These are source/configuration findings, not exploit demonstrations or end-to-end tests.

### Traceability — production reward-path findings and user instruction
This section records the user's reminder that the email/verification/branding pause and all subsequent weakness-audit work belong in this canonical document. It also records the read-only production inventory, the `award-python-run` evidence-gating flaw, and the actual production `award_learning_xp` RPC definition and ACL. The starting document blob fetched immediately before this append was `271e085fc24cf0bf45d4cc3660c809bdd555f70c`. The GitHub commit and new blob identifiers are recorded after the write and independently verified below.


### Traceability identifiers — email pause and production reward audit
The checkpoint above was saved on branch `audit/reward-integrity-phase1-20261107` as commit `5bee98de0f38bfc6c16294a589938aa932d35d9a`, producing document blob `9955cd7bf2b03e04ec92db4bab07f800eaab0d64`. An independent fetch immediately after the write returned that exact blob SHA and confirmed the checkpoint section was present. This verifies that the user instruction, email/branding pause, production Edge Function findings, RPC definition/ACL, scope, and next actions were persisted in the canonical document. It does not mean any weakness has been fixed or production changed.


Traceability follow-up verification: the preceding traceability addendum was committed as `eb06b01badb747d385c4d2343f8e028a661b7078`, producing blob `7ce318687fa327e4cfec13527493e8ebb33b8569`. A subsequent independent fetch returned blob `7ce318687fa327e4cfec13527493e8ebb33b8569` and confirmed the addendum text. The preceding checkpoint's commit/blob pair is `5bee98de0f38bfc6c16294a589938aa932d35d9a` / `9955cd7bf2b03e04ec92db4bab07f800eaab0d64`.


## Read-only comparison — production and Pylearn-Dev reward boundary (2026-11-17)

### Inspection scope
- Re-fetched this canonical handover and both companion documents from GitHub before continuing.
- Read-only Supabase inspection of production project `vzgbxoxscmlmacxciwze` and isolated Free development project `rhtfripfqwccbhcwgoxy`.
- Retrieved deployed source for production `award-learning-reward` and `award-python-run`, plus Dev `verify-learning-activity`.
- Retrieved PostgreSQL function definitions, security attributes, search_path settings, and EXECUTE grantees. No function was invoked and no database/source/configuration was changed.

### Confirmed comparison

1. **Production legacy reward RPC remains vulnerable to client-writable progress flags.**
   - `public.award_learning_xp(uuid,text,text,text)` is `SECURITY DEFINER`, has an empty search_path, and explicitly checks for the service_role JWT. EXECUTE grantees observed: `postgres`, `service_role`.
   - Despite those protections, its reward gate still reads `public.lesson_progress`: quiz accepts `quiz_best_score >= 100`, lesson accepts `completed = true`, and challenge accepts `challenge_completed = true`.
   - Production `award-learning-reward` (ACTIVE v3, `verify_jwt=true`) validates the user's bearer token and derives the user ID from Auth, but accepts caller-supplied lesson/event values and invokes the service-role RPC. Therefore the authenticated client-to-function-to-RPC path still relies on client-writable flags as evidence. This is a source/configuration finding; no exploit request was sent.

2. **Pylearn-Dev has the fail-closed legacy RPC and the separate evidence-based transaction.**
   - Dev `public.award_learning_xp` (SECURITY DEFINER, empty search_path; EXECUTE observed only for `postgres` and `service_role`) now rejects the legacy path with `verified_activity_required`.
   - Dev `private.record_verified_learning_event` is SECURITY DEFINER with empty search_path and explicit service_role JWT validation. It checks supported lesson/event scope, requires verified quiz evidence before lesson evidence, inserts unique private evidence, preserves historical XP event-key deduplication, updates stats once, and calculates new achievements from private evidence.
   - Its public-schema `record_verified_learning_event` wrapper is SECURITY INVOKER and delegates to the private implementation. EXECUTE grantees observed for both functions: `postgres`, `service_role`.
   - The Dev Edge Function `verify-learning-activity` is ACTIVE v1 with `verify_jwt=true`; its source validates request shape, authenticates via Auth `getUser`, derives the user ID from the verified account, applies rate limiting, validates server-held quiz/objective answers, and calls the atomic RPC.
   - Dev's verified challenge scope remains lessons 2, 6 and 13 only. Unsupported challenge modes do not reach authoritative XP.

3. **Separate remaining production issue: Python-run achievement.**
   - Production `award-python-run` remains ACTIVE v1 with `verify_jwt=true`. Its source authenticates the user, then directly upserts achievement ID `code` without a server-verifiable execution receipt. It is not safe to treat authentication as proof that Python ran.
   - Do not re-enable the frontend call or award this achievement until a trustworthy execution-evidence design exists.

### Current conclusion and next gate
- The Dev database/API boundary is materially safer than production's legacy reward path, but this does not establish end-to-end browser correctness.
- Production remains unchanged and must not be described as fixed. Do not deploy Dev migrations/functions or modify production without separate review and explicit approval.
- The next practical gate remains authenticated preview browser validation and Android Chrome/Samsung Internet regression, using an already-working provider and a synthetic/dev identity where possible. Before that, confirm the actual preview deployment and its Auth redirect configuration; do not restart signup-email/SMTP troubleshooting.
- Continue preserving existing accounts, XP/event history, achievements, visible progress, notes, bookmarks, reviews and challenge history.

### Exact read-only evidence
- Production `award-learning-reward`: ACTIVE v3, `verify_jwt=true`; source hash `5263ad724f88f0a5e15fdf27667bacbee0695ff1ece34dad39bc2b76f0911864`.
- Production `award-python-run`: ACTIVE v1, `verify_jwt=true`; source hash `df1cc873e29eaff27453ac7b7e2c98904c04db8e2161398787eea6e025f383ff`.
- Dev `verify-learning-activity`: ACTIVE v1, `verify_jwt=true`; source hash `61cbba8a0a9eafd92453186d47137e4023b9652d5803153c1d52e86fa5c6935c`.
- Production and Dev RPC definitions/grants were queried read-only on 2026-11-17. No SQL writes, function invocations, deployments, or production changes were performed.


## Detailed RPC comparison — Dev verified reward transaction vs Production legacy RPC (2026-11-17)

### Scope and source versions
- Compared live Production project `vzgbxoxscmlmacxciwze` against isolated Free Pylearn-Dev project `rhtfripfqwccbhcwgoxy`.
- Read-only inspection covered both live PostgreSQL function definitions and ACLs, reward-related table columns/constraints/indexes/RLS/policies, Dev private-schema grants, deployed Edge Function source, and the feature-branch migration/contract/frontend source.
- Feature branch inspected: `feat/server-authoritative-rewards-20261107`.
- Relevant tracked source blobs:
  - `supabase/functions/verify-learning-activity/index.ts`: `746bff46a452107012e94eaa3a0e6f465beddf78`.
  - `supabase/migrations/20261107194500_server_authoritative_learning_rewards.sql`: `0e2325f227709a769b6aef5991f9c7d6eb60fb1b`.
  - `supabase/migrations/20261107200500_private_reward_tables_deny_policies.sql`: `44f18ec27017a16c880c197019612b0935c4eefa`.
  - `docs/SERVER_AUTHORITATIVE_REWARDS_CONTRACT.md`: `c2af4f92fff34c2a09a23f9592c44df2dd9e153e`.
  - `docs/SERVER_AUTHORITATIVE_REWARDS_DESIGN.md`: `6b6e31e18ea25a8e8ab644083d3a7d4607c782fe`.

### Exact behavior difference

| Concern | Production `public.award_learning_xp` | Pylearn-Dev |
|---|---|---|
| Trust source | Reads user-editable `public.lesson_progress` flags | Reads server-owned `private.learning_reward_evidence` |
| Quiz gate | `quiz_best_score >= 100` | Server Edge Function checks the submitted choice against server-held answer indexes |
| Lesson gate | `completed = true` | Requires previously recorded verified quiz evidence for the same user/lesson |
| Challenge gate | `challenge_completed = true` | Only objective challenges for lesson IDs 2, 6, 13; answer checked by Edge Function |
| Lesson ID scope | Numeric string pattern, no current 0–13 upper bound | Explicit 0–13 range |
| XP values | Quiz 15, lesson 20, challenge 30 | Same 15/20/30 values |
| Deduplication | Unique `xp_events(user_id,event_key)`, key `lesson_id:event_type` | Unique evidence key plus same historical XP event key |
| Stats/streak | Updated only when new XP event inserted | Same; one transaction with evidence, XP event, stats and achievements |
| Achievements | Derived from mutable progress flags | New qualification derived from private evidence and server-maintained stats |
| Legacy RPC | Continues to award from progress flags | Explicitly rejects with `verified_activity_required` |

### Dev controls that passed read-only inspection
- `private.record_verified_learning_event` is SECURITY DEFINER, has an empty search_path, and explicitly requires a service_role JWT. Its execute ACL lists only `postgres` and `service_role`.
- Public `record_verified_learning_event` and `reserve_learning_attempt` wrappers are SECURITY INVOKER and their observed execute ACLs list only `postgres` and `service_role`.
- The Dev legacy `public.award_learning_xp` is SECURITY DEFINER but now fails closed after the service-role check. Its observed execute ACL also excludes `anon` and `authenticated`.
- Dev private schema ACL grants USAGE to service_role; no USAGE grant was observed for anon/authenticated. Both private reward tables have RLS enabled, explicit deny policies for anon/authenticated, and table grants only to postgres in the inspected role-table grants.
- Evidence uniqueness is `(user_id,lesson_id,event_type)`; XP history uniqueness remains `(user_id,event_key)`; achievement uniqueness remains `(user_id,achievement_id)`.
- Existing public reward-table RLS policies remain user-scoped SELECT-only for stats, XP events and achievements. Client-owned lesson_progress remains writable for display/sync, but the Dev reward RPC no longer trusts it.
- Dev `verify-learning-activity` is ACTIVE v1 with `verify_jwt=true`. It validates the session with Auth `getUser`, derives user_id from that verified user, validates strict request shapes, applies the rate limit, checks server-held answers, then calls the RPC.
- Dev legacy RPC and verified RPC execute permissions were checked directly in PostgreSQL. No user data or reward data was changed.

### Remaining gaps and rollout blockers

1. **Production still needs the Dev trust-boundary replacement. BLOCKER.**
   - Production's active `award-learning-reward` Edge Function (v3) authenticates the user but accepts caller-provided lesson/event values and calls the legacy service-role RPC.
   - The Production RPC then accepts mutable progress flags as proof. Authenticated user identity alone does not prove the learning event.
   - Before enabling the new frontend in Production, apply a reviewed additive schema/RPC migration that creates the private evidence/attempt tables and service-role-only functions, then replace Production `public.award_learning_xp` with the tested fail-closed behavior. Do not leave the old RPC awarding from progress flags.

2. **Retire or neutralize the old Production Edge Function. BLOCKER for clean cutover.**
   - After the RPC is fail-closed, the old `award-learning-reward` endpoint should no longer be an alternate reward path. It can be temporarily left only if its call demonstrably fails closed; the cleaner cutover is to disable/remove it after the new verifier is deployed and frontend routing is switched.
   - Verify no deployed frontend bundle or queued legacy request still invokes it.

3. **Python-run achievement endpoint is a separate integrity issue. BLOCKER for badge integrity, not XP transaction.**
   - Production `award-python-run` remains ACTIVE v1 and directly upserts achievement `code` after authentication, without proof of a completed Python execution.
   - Feature-branch frontend removed the old call, but the Production endpoint remains deployed. Retire it or replace it only after a trustworthy execution-receipt design exists. Do not treat a client-side Worker result as proof.

4. **Lesson completion is intentionally a limited claim, not proof of reading.**
   - Dev's lesson event requires verified quiz evidence, but the lesson event itself is a client request and does not prove the learner read every section. The design explicitly treats proving reading/understanding as a non-goal. Keep that limitation clear in product wording; do not claim stronger verification than the server actually performs.

5. **Challenge prerequisite is a product-policy decision that must be settled before rollout.**
   - The Dev RPC validates challenge eligibility by supported lesson ID and relies on the Edge Function's correct-answer validation, but it does not require prior quiz or lesson evidence for that lesson before awarding challenge XP.
   - If challenge XP is intended to require lesson/quiz completion first, add that prerequisite inside the atomic RPC (not only in the UI) and test it. If correct objective answers alone are sufficient, document that as intentional behavior.

6. **Keep answer keys synchronized with curriculum.**   - The Dev verifier holds 14 quiz answer indexes and objective challenge answers server-side. The contract says these indexes match the current `script.js` option order, but this relationship must be tested on every curriculum/option-order change. Add an automated source/contract check or versioned question identifiers before production. A stale answer key could reject correct answers or validate a different option after content changes.
   - The current fixed achievement threshold of 14 matches the present 14-lesson curriculum. If the lesson count changes, update and test achievement thresholds deliberately; do not silently assume it is dynamic.

7. **Authenticated browser test is still a release gate.**
   - The feature branch contract records SQL transaction assertions for legacy-RPC rejection, forged progress flags, prerequisites, rate limits, XP values, duplicate idempotency, achievements, unsupported challenges and historical XP-key deduplication; it also records a passed Supabase security advisor and passed GitHub source checks.
   - It explicitly records that authenticated browser invocation and full Android Chrome/Samsung Internet regression have not yet been completed. The feature-preview Auth redirect allowlist also still needs its actual preview origin before the sign-in flow can be tested.
   - Therefore Dev's database/API design is promising and has meaningful transaction-level tests, but it is not yet end-to-end release-verified.

### Recommended production rollout order — not authorized or performed
1. Finish review of challenge prerequisite policy and automated answer-key synchronization.
2. Confirm the feature-preview origin and Auth redirect allowlist; run authenticated preview tests with a synthetic Dev user.
3. Test successful and incorrect quiz answers, lesson-before-quiz rejection, supported/unsupported challenges, duplicate/concurrent requests, rate limiting, retry after network loss, sign-out/account switching, and server/client XP reconciliation.
4. Complete Android Chrome and Samsung Internet regression, including progress, notes, bookmarks, reviews, challenge history, existing XP and achievements.
5. Prepare a reviewed additive Production migration from the current live schema (do not replay the incomplete historical migration set). Back up/record current counts and definitions first.
6. Deploy the private evidence tables/RPC and verifier to Production; fail-close the legacy RPC; then switch the Production frontend to the verified endpoint.
7. Retire the old reward and Python-run endpoints after confirming no active client uses them. Verify real Production behavior only after explicit approval.
8. Preserve all existing accounts, XP totals/events, achievement rows and visible progress. Never backfill trusted evidence from old mutable progress flags; existing XP event keys must prevent duplicate awards.

### What was and was not done in this checkpoint
- Completed: read-only SQL catalog inspection, RPC/function definition and ACL comparison, private schema/table RLS/grant inspection, deployed Edge Function source review, feature-branch migration/contract/frontend review.
- Not done: no RPC invocation, no exploit attempt, no SQL write, no migration application, no Edge Function deployment/invocation, no Vercel setting change, no browser sign-in, no production data change, and no source-code modification on the feature branch.
- Production remains unchanged and still has the audited legacy trust-boundary weakness. Dev remains the only environment with the new verified reward transaction.


## Challenge reward prerequisite approved and enforced in Dev (2026-11-17)

### User decision
- The user explicitly approved the recommendation: **a learner must first pass the verified lesson quiz before earning the additional 30 XP from that lesson's objective challenge**.
- Intended progression is now: verified quiz pass = 15 XP; lesson completion after quiz = 20 XP; supported objective challenge after quiz = 30 XP.
- This is a server/database rule, not merely a frontend lock. The server-held correct-answer check remains required before the database records challenge evidence.

### Implementation completed in isolated Dev
- Added migration: `supabase/migrations/20261117170000_require_quiz_before_challenge_reward.sql`.
- The migration replaces `private.record_verified_learning_event` with a version that checks for existing verified `quiz` evidence for the same user and lesson before accepting a `challenge` event. If absent, it raises `quiz_required`; no challenge evidence, XP event, XP total, streak, or achievement is written.
- The existing same-lesson quiz prerequisite for the 20 XP lesson event remains in place.
- The Edge Function already maps database `quiz_required` to HTTP 409, so no Edge Function change was required for this policy.
- Applied the migration successfully to isolated Supabase Dev project `rhtfripfqwccbhcwgoxy`. **No Production database was changed.**
- Committed the migration to feature branch `feat/server-authoritative-rewards-20261107`:
  - Commit: `7bca514e165e53180aad470ea5ac4caf5174dca3`
  - File blob: `968f4169948af8600a2217ec5629e2c021802484`
  - Independently fetched the new file and confirmed it contains the quiz prerequisite check.

### Verification
- Read back the deployed Dev function definition and confirmed the challenge branch includes the `quiz_required` guard.
- Confirmed function privileges: `anon` cannot execute; `authenticated` cannot execute; `service_role` can execute.
- Ran a rollback-only SQL transaction test using an existing Dev Auth user:
  1. Challenge event without verified quiz evidence was required to raise exactly `quiz_required`.
  2. Inserted quiz evidence inside the same transaction, then submitted the challenge event; the function returned the expected 30 XP.
  3. Rolled back the entire transaction, leaving no test evidence or reward data behind.
- First test attempt failed because PostgreSQL inferred unknown/integer argument types for the RPC call. Corrected the test with explicit text/smallint casts; the corrected test passed. This was a test-call typing issue, not an application or database migration failure.
- Dev Supabase Security Advisor after the migration reported only the already-known warning that leaked-password protection is disabled; no new reward-table/function lint was reported.
- Supabase changelog checked on 2026-11-17. The current Data API exposure default concerns new public-schema tables and does not change this migration's private-schema design. CLI v3 hosted-change behavior is not relevant to this MCP-applied Dev migration. Reference: https://supabase.com/changelog?types=breaking-change

### Still pending — do not call this end-to-end complete
- The recommended automated answer-key synchronization test is **not yet implemented**. The verifier's 14 answer indexes still need an automated check against the lesson question/option source or versioned question IDs, so curriculum reordering cannot silently desynchronize the server's accepted answer.
- Authenticated preview/browser tests and Android Chrome/Samsung Internet regression remain release gates.
- Production migration, Production Edge Function changes, Production frontend switch, and retirement of the legacy/Python reward endpoints remain unperformed and require a separate reviewed rollout.
- The existing Dev migration/function is not evidence that Production is fixed.

### Updated next actions
1. Add an automated answer-key/source synchronization check and run it against the current 14-lesson curriculum.
2. Confirm the actual Vercel preview origin is in Supabase Dev Auth redirect allowlist; then run authenticated browser tests.
3. Verify challenge-before-quiz is rejected in the actual Edge Function path, and quiz-then-challenge awards 15 + 30 XP exactly once.
4. Complete Android Chrome and Samsung Internet regression without disturbing existing account data.
5. Only after those gates, prepare a separate additive Production migration and rollout plan; do not deploy without explicit approval.


### Source-check workflow inspection (2026-11-17)
- Inspected `.github/workflows/pylearn-source-checks.yml` on the feature branch (blob `60d54b3fdf777d7ff381779ae0a934b096d62fe7`).
- Existing CI checks JavaScript syntax and several reward-boundary grep assertions, but it does **not** parse the 14 lesson quiz question/option arrays or compare their order/content with the Edge Function's `QUIZ_ANSWER_INDEX`.
- No workflow/source-check file was changed in this checkpoint. The answer-key synchronization guard remains the next code task; it must fail CI when question wording or option order changes without a corresponding server-verification update, and must not pretend to validate semantic correctness of the answer index.


## Automated quiz answer-key synchronization check added and CI-verified (2026-11-17)

### Why this was necessary
- The reward verifier stores the correct answer positions for all 14 lesson quizzes in server-side `QUIZ_ANSWER_INDEX`.
- The learner-facing questions and option order live separately in `script.js`.
- If someone changes the question or reorders its options but forgets to update the server-side index, a learner could be marked wrong for choosing the correct visible answer, or a different option could be accepted.
- The existing GitHub Actions workflow did not compare those two sources. This checkpoint closes that source-drift gap.

### What was added
1. **Reviewed answer-key manifest:** `supabase/tests/reward-quiz-answer-key.json`.
   - Records all 14 lesson IDs, exact question wording, exact option order, and the independently reviewed zero-based correct answer index.
   - The indexes were checked against the meaning of each question and option, not merely copied as an unexplained number list.
2. **Automated checker:** `scripts/check-reward-quiz-answer-key.mjs`.
   - Reads the quiz questions/options from `script.js`.
   - Reads the server's `QUIZ_ANSWER_INDEX` from `supabase/functions/verify-learning-activity/index.ts`.
   - Compares the frontend question wording and option order against the reviewed manifest.
   - Compares each server answer index against the reviewed manifest and checks that each index is within the option list.
   - Fails with a lesson-specific explanation if a question/options list drifts, a quiz is added/removed, or the server index differs.
   - This is a synchronization check, not an AI or semantic proof of correctness. When curriculum changes, a developer must independently review the correct answer and deliberately update the manifest and server key together.
3. **CI integration:** `.github/workflows/pylearn-source-checks.yml` now runs `node scripts/check-reward-quiz-answer-key.mjs` before the existing reward-boundary grep checks.

### Exact GitHub evidence
All three files were independently fetched from feature branch `feat/server-authoritative-rewards-20261107` after creation/update.

| File | Commit containing the change | Verified blob SHA |
|---|---|---|
| `supabase/tests/reward-quiz-answer-key.json` | `737146dc14f9609a06e1a970d4ab2d552c93a98d` | `0316aa4b720a34c8c44594283399c95d1e3c44d8` |
| `scripts/check-reward-quiz-answer-key.mjs` (final corrected version) | `d3aa86cb371673682663fb2f985d1c8a3aefa5ea` | `67eef3738377d31332d60cc6f8ea946c55d3ebd0` |
| `.github/workflows/pylearn-source-checks.yml` | `c18b357a07c768ff6697c18bbc14bda775f39898` | `7ef80cc7692f5480e4531ae081c060542e706bd8` |

### CI test history — including the failed attempt
- First workflow run after wiring the new CI step: run 10, commit `c18b357a07c768ff6697c18bbc14bda775f39898`, failed. Inspection showed an escaping error in the newly generated checker source, so the checker regex/string parsing was corrected. This was a test-code defect; no application runtime, reward database, or Production code was changed by that failure.
- Corrected checker commit: `d3aa86cb371673682663fb2f985d1c8a3aefa5ea`.
- Final GitHub Actions run: **run 11 passed** for commit `d3aa86cb371673682663fb2f985d1c8a3aefa5ea`. The JavaScript syntax step, new quiz synchronization step, and existing reward-boundary step all completed successfully.
- Run evidence: https://github.com/YAbu528/Pylearn/actions/runs/44105177401

### What this protects — and what it does not
- Protects against unnoticed question wording changes, option reordering, adding/removing quizzes, and mismatches between the reviewed answer index and the server's answer-index array.
- It does not independently determine whether a newly authored question's answer is pedagogically or factually correct. A human must review a changed question and deliberately update the manifest.
- The check currently targets the 14 existing lesson quiz records and the current server constant. If the lesson curriculum expands, update the checker/manifest deliberately rather than silently extending assumptions.
- This change is confined to the feature branch and CI. It does not change lesson UI, user records, XP totals, achievements, Supabase Production, or the public GitHub Pages deployment.

### Current next steps
1. Confirm the actual Vercel preview URL and ensure it is allowed in Pylearn-Dev Auth redirect settings.
2. Run authenticated preview tests through the real `verify-learning-activity` Edge Function, including challenge-before-quiz rejection and quiz-then-challenge XP exactly once.
3. Complete Android Chrome and Samsung Internet regression while checking that existing accounts, XP, achievements, progress, notes, bookmarks, reviews, and challenge history remain intact.
4. Only after the above release gates, prepare the separate Production migration and rollout review. Production remains unchanged and must not be deployed without explicit approval.


## Latest Dev preview deployment inspected — Auth redirect allowlist is the remaining gate (2026-11-17)

### Preview deployment
- Vercel created a READY preview deployment for feature branch `feat/server-authoritative-rewards-20261107`, commit `d3aa86cb371673682663fb2f985d1c8a3aefa5ea`.
- Deployment ID: `dpl_CcTUt8PnmjDVKNifbR3Lf9CUzns3`.
- Preview URL: https://pylearn-n55fu3hot-yabu528s-projects.vercel.app/
- The deployed page returned HTTP 200 when fetched.
- Independently fetched the deployed `script.js` and confirmed:
  - It calls `verify-learning-activity`.
  - It does not call the legacy `award-learning-reward` or `award-python-run` endpoints.
  - It does not expose `QUIZ_ANSWER_INDEX` or the objective challenge answer strings.
  - Its hostname-based routing selects the Dev Supabase URL for this preview host. It also contains the Production URL for stable/production hosts by design; this does not mean this preview uses Production.
- Relevant source file on the feature branch: `script.js`, blob `43a2f00237972dbf449fc1787eab965b88978684`. The preview deployment's Git commit is the same `d3aa86cb371673682663fb2f985d1c8a3aefa5ea`.

### Auth redirect allowlist status
- The Edge Function CORS origin pattern accepts generated preview hostnames of the form `pylearn-<deployment>-yabu528s-projects.vercel.app`; the current preview hostname matches that pattern.
- This does **not** automatically add the hostname to Supabase Auth's separate Redirect URLs allowlist.
- The Supabase management tools available in this workflow expose project metadata but not Auth URL-configuration settings. I did not guess at or change the allowlist.
- Before browser authentication testing, add this exact redirect URL in Pylearn-Dev → Authentication → URL Configuration → Redirect URLs:
  `https://pylearn-n55fu3hot-yabu528s-projects.vercel.app/**`
- Dashboard shortcut: https://supabase.com/dashboard/project/rhtfripfqwccbhcwgoxy/auth/url-configuration
- Because each new Vercel preview deployment can receive a new generated hostname, the wildcard form above is intended to cover this project's generated preview deployments. Keep the stable production URL separately configured; do not replace or remove it.

### Not yet done
- No authenticated sign-in, sign-up confirmation, OAuth callback, or reward Edge Function browser test has been run against this preview.
- No Auth redirect allowlist setting was changed.
- No Production project setting, database, deployment, or user data was changed.
- The preview was fetched programmatically only; visual/mobile behavior still needs the user's Android Chrome and Samsung Internet testing after Auth is configured.

### Evidence and next checkpoint
- Vercel deployment metadata tied the preview to commit `d3aa86cb371673682663fb2f985d1c8a3aefa5ea`; the source `script.js` blob is `43a2f00237972dbf449fc1787eab965b88978684`.
- CI for the same commit passed in GitHub Actions run 11: https://github.com/YAbu528/Pylearn/actions/runs/44105177401
- Next: user adds the Dev Auth Redirect URL above; then run the authenticated browser flow and continue the reward-integrity tests.


## Preview authentication test checkpoint — Supabase redirect was added, but Vercel SSO blocks the preview (2026-11-17)

### User action acknowledged
- The user confirmed that the previously supplied preview wildcard redirect URL was added in Pylearn-Dev → Authentication → URL Configuration.
- This confirms the user completed the requested dashboard action. The setting itself is not exposed through the available read-only Supabase project metadata, so I have not claimed an independent dashboard read-back.

### Browser test result
- Started an unauthenticated browser inspection of `https://pylearn-n55fu3hot-yabu528s-projects.vercel.app/`.
- The browser did **not** reach PyLearn. It was redirected to Vercel's own login page at `vercel.com/login` before the app or Supabase Auth screen could load.
- Vercel showed its own provider choices (Email, Google, GitHub, ChatGPT, SAML SSO, Passkey, and additional providers) and its own Sign Up links. These are Vercel deployment-access controls, not PyLearn sign-in controls.
- The browser run completed without submitting credentials, creating an account, changing settings, or modifying data.
- The same preview URL still returns HTTP 200 when fetched through the Vercel account-authorized fetch path. That proves the deployment responds, but it is not an ordinary unauthenticated browser test and does not bypass the protection for the user's Android browser.

### Root cause confirmed in Vercel project settings
- Vercel project: `pylearn`, project ID `prj_HlVIx5aWKT2wYNODSgkARMnP9v7p`, team ID `team_vd1mzBoMlw3OpYgGwua9UgW6`.
- Project setting read-back: `ssoProtection.enabled = true`, `ssoProtection.deploymentType = all_except_custom_domains`.
- Password protection is disabled. The current generated `pylearn-<deployment>-yabu528s-projects.vercel.app` preview hostname is not one of the project's custom domains, so it is caught by the enabled SSO protection.
- This is separate from Supabase Auth's Redirect URLs allowlist and separate from the Edge Function CORS allowlist. Adding the Supabase redirect was necessary, but it cannot remove Vercel's outer access gate.

### What was not changed
- I did **not** disable Vercel SSO protection, change project domains, alter Supabase Auth settings, sign in with a personal account, or change any Production setting.
- No database or user data was changed.

### Decision needed before browser testing can continue
- The preview needs an access path that ordinary browsers can open. Options to review are: (a) add a dedicated custom preview domain/branch alias that is excluded by the current `all_except_custom_domains` protection rule, if Vercel permits it for this project; or (b) change the project's Vercel SSO protection scope. Do not change either setting without the user's explicit approval.
- After an approved access path is available, repeat the browser test and then test the real PyLearn sign-in, sign-up/confirmation and verified-learning requests. Until then, authenticated end-to-end testing remains blocked.

## Python "First Code" achievement audit on the feature branch (2026-11-17)

### What the feature branch currently does
- In feature-branch `script.js`, the badge catalogue still defines `code` / "First Code" as earned when `state.runs >= 1` (line 329 at the inspected source revision).
- A successful local Python Worker `run-result` increments `state.runs` and calls `save()` (line 1203). That counter is browser-local state; it is not a server-issued execution receipt.
- More importantly, `renderBadges()` treats signed-in users differently from guests: for a signed-in user, earned badges come only from the server-loaded `cloudAchievements` list; guest badges are calculated from local state. The signed-in achievement list is read from `public.user_achievements`.
- The feature-branch frontend no longer invokes `award-python-run`. It therefore no longer lets the browser ask the server to award the badge merely by sending an authenticated request. This removes the known insecure award path from the new frontend.
- However, there is not yet a replacement server-verifiable Python execution receipt or event. As a result, a new signed-in learner cannot earn the First Code badge through the feature-branch flow at present. Existing achievement rows are not deleted and will continue to appear because they are already in the server achievement list.

### Production endpoint status
- Production `award-python-run` remains ACTIVE version 1 with `verify_jwt=true`.
- Its deployed source authenticates the bearer token, then upserts `{ user_id, achievement_id: "code" }` into `user_achievements`. It does not receive or independently validate a Python program, execution result, or server-issued receipt.
- Production deployed source SHA-256: `df1cc873e29eaff27453ac7b7e2c98904c04db8e2161398787eea6e025f383ff`.
- The tracked feature-branch source file `supabase/functions/award-python-run/index.ts` remains present (blob `fb8d02d909669b2186c44b2933cfe7478afe4f13`), but the feature-branch `script.js` at blob `43a2f00237972dbf449fc1787eab965b88978684` contains no invocation of that endpoint.
- This is an intentional security gap pending a design decision, not a completed badge implementation. Do not restore the old endpoint call as a shortcut and do not trust the client-side Worker result as server proof.

### Safe next design decision
- Decide whether "First Code" should remain a server-synced achievement and, if so, whether PyLearn should use a server-controlled execution environment/receipt or another independently verifiable mechanism. If a trustworthy receipt is not practical within the project's cost and hosting constraints, keep the badge unavailable to new signed-in users for now rather than silently reintroducing a forgeable award.
- Any eventual change must preserve existing `user_achievements` rows and must be tested in Dev first. Production endpoint retirement still requires a reviewed rollout and explicit approval.


## Approved preview-access setup attempted — branch domain added, but Vercel SSO still intercepts it (2026-11-17)

### User approval
- The user explicitly approved creating a dedicated public preview domain/branch alias while keeping the existing Vercel SSO protection in place.

### Domain created and verified
- Added `pylearn-preview-eight-roan.vercel.app` to Vercel project `pylearn`.
- Linked the domain directly to Git branch `feat/server-authoritative-rewards-20261107`.
- Vercel returned `verified = true` and the project-domain read-back independently confirmed the exact domain and branch mapping.
- Project ID: `prj_HlVIx5aWKT2wYNODSgkARMnP9v7p`.
- Team ID: `team_vd1mzBoMlw3OpYgGwua9UgW6`.
- Existing SSO project setting was not modified.

### Browser test result — did not bypass SSO
- Opened `https://pylearn-preview-eight-roan.vercel.app/` in an ordinary unauthenticated browser.
- It redirected to Vercel's authentication page (`vercel.com/signup` / Vercel login UI) before PyLearn loaded.
- PyLearn account sign-in/sign-up UI did not load.
- Therefore, although Vercel lists this as a verified project domain and branch-specific mapping, it is still subject to the project's SSO protection in actual browser access. Do not assume that every `.vercel.app` project domain is exempt from Vercel Authentication.

### What was not changed
- Did not disable or weaken project SSO protection.
- Did not change Supabase Auth redirect settings or Edge Function CORS.
- Did not sign in, submit forms, create users, or modify application/database data.
- The branch-specific domain remains attached to the feature branch but is not yet a public unauthenticated route.

### Remaining access requirement
- To use the `all_except_custom_domains` exception, Vercel appears to require a genuinely user-owned custom domain rather than another Vercel-managed `.vercel.app` hostname. A real custom domain would need to be supplied/owned by the user and verified through DNS.
- Alternative: create a temporary Vercel shareable protection-bypass URL for the preview. That would leave the project's SSO setting enabled, but anyone possessing the share URL could view the preview until the link expires (new links typically expire after 23 hours). This is a bearer link and should be created only after the user explicitly chooses this access method.
- Next: ask whether the user has a domain they control that can be attached to Vercel, or whether they approve a temporary shareable preview-access link. After a working access path is chosen, add the exact hostname to Pylearn-Dev Auth Redirect URLs and ensure the verifier Edge Function CORS policy allows that origin before authenticated tests.


## Temporary preview access link created and verified (2026-11-17)

### User decision and access method
- The user explicitly chose a temporary personal/shareable Vercel access link instead of supplying a custom domain.
- Created/reused a Vercel shareable access link for the existing preview alias:
  `https://pylearn-preview-eight-roan.vercel.app/`
- Vercel reported that the share link was **reused**, not newly generated, and gave this expiry: **November 18, 2026 at 4:02:19 PM** (Vercel-reported display time).
- The actual share URL contains a bearer-style `_vercel_share` secret. **It is intentionally not copied into this public repository document**; the user received it in the ChatGPT conversation. Anyone who obtains that URL can access the protected preview until expiry. Treat it as private and do not post it publicly.
- This access method does not turn off project-wide Vercel SSO and does not change the project's protection configuration.

### Verification result
- Used the share-enabled preview URL through Vercel's protected-deployment fetch path.
- Result: **HTTP 200 OK** and the response contained the actual PyLearn HTML page, including the PyLearn title, account sign-in form, navigation, lesson/dashboard sections, Python playground, and footer.
- This confirms the temporary access link gets past the Vercel SSO interstitial and reaches the preview app's HTML. It does **not** yet prove interactive JavaScript, Supabase authentication, OAuth/email callbacks, reward verification, or Android layout work correctly.
- The earlier unauthenticated browser test against the same preview alias failed by redirecting to Vercel login/SSO; this was an access-protection failure, not a PyLearn application error. The temporary share link resolved that access barrier.
- The older generated preview URL also remained SSO-protected. No custom domain was configured.

### What changed / what did not
- Changed: a shareable access link was reused for the preview alias.
- Not changed: Vercel project SSO settings, deployment protection policy, Git branch mapping, Supabase Auth Redirect URLs, Supabase Edge Function CORS, any Supabase database schema/data, user accounts, or Production.
- The alias remains mapped to branch `feat/server-authoritative-rewards-20261107`.
- The share URL is temporary access only; it is not a permanent public preview hostname.

### Next work
1. Use the temporary share URL for preview access while it remains valid; keep it private.
2. Before authentication testing, separately confirm/add the exact preview origin to the **Dev Supabase Auth Redirect URLs** and ensure the verifier Edge Function CORS allows that origin. These are separate controls and were not changed as part of creating this link.
3. Continue authenticated synthetic-user preview tests and Android Chrome/Samsung Internet regression only after the redirect/CORS checks are complete.
4. If the link expires before testing is finished, create/reuse a fresh share link only when the user asks to continue access.


## Dedicated preview origin added to Dev verifier CORS (2026-11-17)

### Why this was needed
- The temporary Vercel share link solved access through Vercel's SSO gate, but it does not change the browser's Origin header.
- The Dev `verify-learning-activity` Edge Function had an allowlist for the GitHub Pages production origin, the stable PyLearn Vercel domain, and generated deployment URLs matching `pylearn-<deployment>-yabu528s-projects.vercel.app`.
- The dedicated alias `https://pylearn-preview-eight-roan.vercel.app` did not match that generated-deployment pattern, so browser requests from this preview would be rejected by the function's explicit origin check.

### Change made
- Added the exact origin `https://pylearn-preview-eight-roan.vercel.app` to both CORS allowlist checks in `supabase/functions/verify-learning-activity/index.ts`:
  1. The response-header allowlist that decides whether to return `Access-Control-Allow-Origin`.
  2. The request-origin gate that allows or rejects OPTIONS and POST requests.
- Kept the allowlist exact. Did not add a broad wildcard for all Vercel domains.
- Committed the source change to feature branch `feat/server-authoritative-rewards-20261107`.
- Deployed the same source to the isolated Supabase Dev project `rhtfripfqwccbhcwgoxy` only. The function remains ACTIVE with `verify_jwt=true`.

### Verification
- GitHub file was independently fetched after commit. Verified blob SHA: `b26bb9a24b6a3e4884bc301a8aefe672be1b4767`.
- Feature-branch commit: `e743948cf0cf9a41f9d972d877aa35c4870da319`.
- The exact preview origin appears twice in the verified source, corresponding to both required checks.
- Supabase Dev deployment returned ACTIVE version 2, SHA-256 `cc3b692597964ff1537dee87e83326ed97677e5c5d21b591b9362d6428b5c6b5`; an independent function read-back confirmed the exact origin is present and version is 2.
- This is source/deployment read-back verification. A real browser OPTIONS/POST from the preview has not yet been exercised, because the Dev Auth redirect allowlist still needs the user to add the new preview URL and sign in.

### What did not change
- No Production Supabase project or Edge Function was changed.
- No database schema, records, XP, achievements, accounts, or user data changed.
- No Supabase Auth URL Configuration was changed; the available connected actions do not expose that dashboard setting.
- The existing Dev redirect entry for the older generated preview URL was not removed or replaced.

### Remaining manual step before browser authentication tests
- In Pylearn-Dev > Authentication > URL Configuration, add this additional Redirect URL:
  `https://pylearn-preview-eight-roan.vercel.app/**`
- Do not change the Site URL; it should remain the production PyLearn URL.
- Keep the existing old generated preview redirect entry as-is for now.
- Save the setting, then report back. After that, test the temporary preview link's email/password and OAuth callback behavior and exercise the Dev verifier from the browser.
- Supabase documentation confirms redirectTo destinations must be on the allowlist and that `**` matches nested paths; see https://supabase.com/docs/guides/auth/redirect-urls.


## User confirmed Dev Auth Redirect URL added (2026-11-17)

### User confirmation
- The user confirmed they added and saved the exact additional Redirect URL in Pylearn-Dev → Authentication → URL Configuration → Redirect URLs:
  `https://pylearn-preview-eight-roan.vercel.app/**`
- This is recorded as a user-reported dashboard change. The connected Supabase management tools do not expose Auth URL Configuration for independent read-back, so do not describe it as independently verified by API.
- The previously existing redirect entry for the older generated preview hostname was not requested to be removed. The Site URL was not changed.

### Current verified environment state
- Preview host: `https://pylearn-preview-eight-roan.vercel.app/`, mapped to feature branch `feat/server-authoritative-rewards-20261107`.
- Vercel SSO remains enabled. The temporary share link is still required for ordinary browser access while it is valid; the raw bearer URL is intentionally excluded from this repository document.
- Dev verifier function `verify-learning-activity`: ACTIVE version 2, `verify_jwt=true`, deployed to Dev project `rhtfripfqwccbhcwgoxy`.
- The exact preview origin is present in both CORS allowlist checks in the deployed Dev verifier source. Source commit: `e743948cf0cf9a41f9d972d877aa35c4870da319`; source blob: `b26bb9a24b6a3e4884bc301a8aefe672be1b4767`; deployed source SHA-256: `cc3b692597964ff1537dee87e83326ed97677e5c5d21b591b9362d6428b5c6b5`.
- The redirect allowlist and function CORS allowlist are separate controls. Both have now been addressed for the dedicated preview origin: CORS was committed/deployed by the assistant; the user reports adding the Auth Redirect URL.

### What remains untested
- No authenticated browser test has yet been run after the user's redirect-setting confirmation.
- No actual browser CORS OPTIONS/POST request from the preview origin has yet been observed.
- No email/password signup/sign-in, confirmation callback, quiz verification, lesson prerequisite, challenge prerequisite, duplicate submission, retry, account-switch, or rate-limit end-to-end browser test has yet passed.
- Android Chrome and Samsung Internet visual/functional regression is still pending.
- The user's confirmation does not itself prove that the preview share URL is currently valid or that Vercel's SSO gate will be bypassed on the user's Android browser.

### Immediate next test sequence
1. User opens the existing private Vercel share link (not the bare hostname) in Android Chrome and confirms whether the PyLearn preview page, rather than Vercel login, loads.
2. Use a synthetic Dev account only. Do not ask the user to send a password, session token, confirmation link, or bearer share URL in chat.
3. Test email/password sign-in and sign-up/confirmation redirects. Social OAuth remains hidden in preview because provider credentials were intentionally not copied.
4. Test verifier flows in Dev: correct quiz earns +15 once; lesson before verified quiz is rejected; lesson after quiz earns +20 once; supported objective challenge before quiz is rejected; after quiz earns +30 once; wrong answers do not award XP; duplicate submissions are idempotent; rate limit and transient retry behave safely.
5. Test sign-out/account switching and ensure no account's queued event is submitted under another account.
6. User performs Android Chrome and Samsung Internet regression and reports observations. Preserve all existing visible progress and cloud data.
7. Record each result here, distinguishing automated evidence from user-reported device observations. Keep Production untouched unless the user separately approves a reviewed rollout.

### External-memory / continuity policy reaffirmed
- This file is the canonical PyLearn project memory and handover. It must be updated after every meaningful project action, discovery, decision, failure, successful test, deployment, user-provided setup change, and next-step change—not only at the end of a phase.
- Preserve historical checkpoints rather than silently rewriting history. Add a dated section for each new checkpoint and update the current status/next-entry summary when needed.
- Record exact repo branch, file path, commit SHA, blob SHA, deployment/function version, project ref, test method/result, and any limitation whenever those values are available.
- Explicitly label claims as inspected, implemented, deployed, independently verified, or user-reported. Never turn a user-reported dashboard action into an independently verified fact.
- Include relevant architecture, decisions, constraints, open weaknesses, and recovery instructions so a fresh ChatGPT session can continue without asking the user to repeat project context.
- Do not store passwords, API keys, service-role keys, OAuth client secrets, session tokens, bearer preview URLs, or other credentials in this public repository document. Store only non-secret identifiers and safe operational instructions. The temporary Vercel share URL remains private in the conversation and must not be copied into GitHub.
- Do not include unrelated personal information; this external memory is for PyLearn project context.



## Protected preview reached through the temporary share link — unauthenticated UI inspection (2026-11-17)

### Access and inspection
- Reused the already-approved Vercel share link for `https://pylearn-preview-eight-roan.vercel.app/`. Vercel reported the link action as `reused`, with the same reported expiry: **November 18, 2026 at 4:02:19 PM**.
- The bearer URL itself is deliberately not stored in this repository. Keep it private; do not paste it into public issues, commits, or documentation.
- A read-only TinyFish browser inspection successfully reached the PyLearn application through the share URL. It did not stop at the Vercel SSO/login page.
- Run ID: `ed064716-da12-4cc9-8d5f-17eb9461f0e8`; run completed in 37 seconds / 4 steps.
- The browser inspection did not submit forms, create accounts, enter credentials, or change application settings/data.

### Observed UI
- The browser agent reported that the actual PyLearn app rendered, including dashboard/lesson content, the Python playground, projects/achievements, and footer links.
- It reported visible email and password inputs, a Sign in button, and a Create an account link.
- It also reported visible Google, Microsoft, and GitHub sign-in buttons. This is a factual observation of rendered controls only; it does not prove those OAuth flows work or that preview OAuth credentials are configured. This observation differs from the earlier expectation that social buttons would be hidden in preview, so their click behavior and callback configuration remain unverified.
- The browser agent reported no visible error message, blocking modal, or obvious page-load failure. Its inspection did not constitute a full console/network trace or prove that all application interactions work. Treat the result as a successful unauthenticated UI-load check only.

### Updated test status
- Vercel share-link access: **browser-access path confirmed for this inspection**.
- PyLearn HTML/UI load and sign-in form rendering: **observed in browser**.
- Supabase Auth redirect allowlist: **user-reported as saved**, not independently read back.
- Real Supabase sign-in/signup/confirmation: **not tested**.
- Social OAuth: **not tested**.
- Dev verifier CORS preflight and authenticated POST: **not tested**.
- Quiz/lesson/challenge XP flows, idempotency, rate limiting, retry/account switching: **not tested end-to-end in browser**.
- Android Chrome and Samsung Internet regression: **not yet reported by user**.

### Next action
- User should open the same private Vercel share URL on the Samsung Galaxy A15 in Chrome and confirm whether the PyLearn preview loads rather than Vercel login. Do not ask the user to send the bearer URL, password, or session token in chat.
- Once the preview loads on the user's device, proceed with a synthetic Pylearn-Dev account for authentication and reward-flow testing. Preserve all existing user data and keep Production unchanged.
- Reconcile the unexpected visible social buttons against actual provider behavior before claiming OAuth works.

### Evidence references
- Feature source CORS change: commit `e743948cf0cf9a41f9d972d877aa35c4870da319`, file blob `b26bb9a24b6a3e4884bc301a8aefe672be1b4767`.
- Dev verifier: ACTIVE version 2, `verify_jwt=true`, project ref `rhtfripfqwccbhcwgoxy`; deployed source SHA-256 `cc3b692597964ff1537dee87e83326ed97677e5c5d21b591b9362d6428b5c6b5`.
- This checkpoint is documentation of the browser inspection only; it makes no source, database, Auth, Vercel protection, or Production change.



## GitLab OAuth sign-in button added to feature branch (2026-11-17)

### User-reported provider setup
- User reported that GitLab sign-in is enabled in the PyLearn Supabase Auth provider settings.
- This is user-reported setup, not independently read back from the Supabase dashboard. No OAuth client secret or other credential is recorded here.
- Supabase's provider identifier used by the frontend SDK is `gitlab`; the expected Supabase callback remains the project's standard Auth callback. The user has already completed the provider configuration step.

### Source inspection and implementation
- Repository: `YAbu528/Pylearn`.
- Base branch: `main`, observed head before this change: `074e35398c8de0a79b1c2470b69b5fe7c1807690`.
- Created isolated feature branch: `feature/gitlab-sign-in-20261117`.
- Updated root `index.html`: added a matching **Continue with GitLab** provider button after GitHub, with an inline GitLab-colored SVG mark and accessible decorative-icon handling.
- Updated root `script.js`: connected the new button to the existing `startSocialSignIn("gitlab", ...)` flow. This reuses the established provider loading/error behavior and does not introduce a second OAuth implementation.
- Updated root `style.css`: added a small provider-logo sizing rule consistent with the existing Google/Microsoft/GitHub marks; the button reuses the existing responsive provider-button styling.
- Updated the CSS and JS query-string versions in `index.html` to avoid stale cached assets.

### Exact GitHub commits
- Initial HTML button + CSS cache-bust commit: `089732bf960d1a510a093691b8fdaec7dbf89b19`.
- OAuth event wiring commit: `3781054a50cd95975c759e77123486f009b5e340`.
- GitLab logo CSS commit: `77cff756aa7db1e021a72cda8fc9def4de64ff4e`.
- Script cache-bust commit: `7ad0dc0dc4213e80166f44648c173c9c7a78ef21`.

### Verification status and limitations
- Source-level inspection confirmed the existing auth form contains Google, Microsoft, and GitHub controls and that the social-auth helper accepts a provider string and calls Supabase `signInWithOAuth`.
- The GitLab control and event listener were added to the same root files used by the hosted frontend.
- No browser render, visual inspection, GitLab OAuth redirect, callback, or authenticated session test has yet been performed after this change.
- Do not claim GitLab sign-in works end-to-end until the user tests it from the Vercel preview on their Android device and confirms the resulting PyLearn session. Supabase being enabled is not by itself proof that the frontend callback flow is correct.
- No Production merge or deployment was performed as part of this source change.

### Next steps
1. Open the Vercel Preview deployment for `feature/gitlab-sign-in-20261117` using the temporary share-link access flow already chosen for this project.
2. Confirm that **Continue with GitLab** appears in the account card, in both light and dark themes, and fits on the Samsung Galaxy A15 screen.
3. Click it and complete GitLab authorization. Confirm the browser returns to PyLearn and the signed-in account state appears.
4. If the OAuth redirect fails, record the exact user-visible error and inspect Supabase redirect allowlist/provider configuration without exposing any client secret.
5. Keep Production untouched until the user approves the preview.


### Preview deployment and pull request checkpoint (2026-11-17)
- Opened PR #42: https://github.com/YAbu528/Pylearn/pull/42 (base `main`, head `feature/gitlab-sign-in-20261117`). PR remains open and unmerged; GitHub later reported `mergeable: true`.
- Latest Vercel preview deployment: `dpl_8LxgPQ6jieyzoVAtUYM3tard86AM`, status **READY**, branch `feature/gitlab-sign-in-20261117`, commit `b3b56b106d378721dc5eafee7c8d892eddd07474`.
- Deployment hostname: `pylearn-e3yafmdfy-yabu528s-projects.vercel.app`.
- A temporary Vercel share link was created for the user. It expires **November 18, 2026 at 5:40:18 PM** (Vercel-reported time). The bearer URL is intentionally not recorded in this public document; share it only with the user in the conversation.
- Deployment READY confirms the Vercel build completed, but does not confirm the visual layout or GitLab OAuth round-trip. User device inspection remains pending.
- Production branch and Production deployment were not changed. PR was not merged.

### Current handoff
- User should open the temporary share link provided in the conversation and inspect the new **Continue with GitLab** button in the account card.
- Then test the button with their GitLab account. Confirm successful return to PyLearn and signed-in account state before approving merge.
- If the button is visually correct but OAuth fails, collect the exact displayed error and investigate provider ID / redirect allowlist settings. Never request the Client Secret in chat.


### GitLab logo sizing correction (2026-11-17)
- User inspected the preview and reported the GitLab mark appeared severely squeezed / too small in width.
- Root cause found in source: a later high-specificity rule forcibly capped every provider SVG at exactly 20×20 px, overriding the earlier `.gitlab-logo` sizing rule. The logo was therefore unable to use a larger footprint.
- Corrected only the GitLab mark sizing: 28×28 px with a 28 px flex basis, while leaving Google, Microsoft, and GitHub icon dimensions unchanged. Added a targeted high-specificity override after the shared provider-logo rule so the GitLab logo is not capped back to 20 px.
- Kept the existing button dimensions, text, provider order, and OAuth event wiring unchanged. This is a sizing adjustment, not an OAuth behavior change.
- Browser/device visual verification is still pending; user should inspect the updated Vercel Preview on their Galaxy A15. Do not merge until they approve.


### GitLab mark artwork correction after screenshot review (2026-11-17)
- User supplied a screenshot of the updated preview. The larger mark was no longer being squeezed by CSS, but it still looked like a simple orange/yellow flame rather than the recognizable full GitLab tanuki mark.
- Inspection of the inline SVG found the red central facet was painted first and then completely covered by the solid orange silhouette. The previous drawing was also a simplified geometry rather than the full multi-facet mark.
- Replaced the inline SVG artwork with a full seven-facet, three-brand-color GitLab tanuki mark, using red (#E24329), orange (#FC6D26), and amber (#FCA326) facets. Adjusted the SVG viewBox to preserve its intended proportions and retained the 28 px CSS footprint.
- No provider button layout, labels, spacing, auth handler, or other provider logos were changed. CSS cache-busting was updated so the preview uses the latest styling.
- Source update committed on `feature/gitlab-sign-in-20261117`; visual verification on the user's device is still pending. Production remains untouched and PR #42 remains unmerged.


### GitLab OAuth 404 investigation (2026-11-17)
- User tested the GitLab sign-in button and reported that the flow showed a loading/redirect state, then ended at a 404 page. The logo itself is now visually accepted.
- Inspected the frontend OAuth handler: it calls `supabaseClient.auth.signInWithOAuth({ provider: "gitlab", options: { redirectTo: window.location.origin + window.location.pathname } })`. The provider identifier is the expected Supabase JS value (`gitlab`); the handler is shared with the already-working social providers.
- Inspected Supabase Auth logs around the user's reported test. At 2026-11-17 18:47:47 UTC, Auth logged `Redirecting to external provider` with `provider: gitlab` and an HTTP 302. One second later, Auth logged a 404 for `GET /callback/oauth/authorize`. This shows the request reached the GitLab OAuth hand-off, but the subsequent callback/request path is not a valid Supabase Auth callback endpoint.
- Supabase's current GitLab setup guide specifies that the GitLab OAuth application's Redirect URI must be the exact project callback URL: `https://vzgbxoxscmlmacxciwze.supabase.co/auth/v1/callback`. The observed `/callback/oauth/authorize` path does not match that required callback. Most likely cause is an incorrect Redirect URI saved in the GitLab OAuth application (or a callback URI mismatch in that app), not the frontend button artwork or provider identifier.
- Supabase's own docs confirm the provider callback URL format and GitLab application setup: https://supabase.com/docs/guides/auth/social-sign-in/auth-gitlab
- Log caveat: the Auth log's Referer was `https://yabu528.github.io/Pylearn/`, not the Vercel preview hostname. Need confirm whether the user tapped GitLab from the production GitHub Pages site or from the latest Vercel preview; do not assume which environment was tested.
- No OAuth secrets were read or changed. No production code was changed. PR #42 remains open and unmerged.
- Next action: have the user inspect the GitLab OAuth application's saved Redirect URI and compare it character-for-character with the Supabase GitLab Callback URL shown in Authentication > Sign In / Providers > GitLab. The exact value should be `https://vzgbxoxscmlmacxciwze.supabase.co/auth/v1/callback`. Do not ask the user to share the client secret. Then retry from the Vercel preview and inspect fresh Auth logs for a successful callback and final redirect.


### Correction: GitLab Redirect URI was already correct (2026-11-17)
- User checked the existing GitLab OAuth application and confirmed its Redirect URI already exactly matches `https://vzgbxoxscmlmacxciwze.supabase.co/auth/v1/callback`.
- Therefore, the earlier hypothesis that the GitLab application's Redirect URI was missing/incorrect is withdrawn. Do not ask the user to change this URI; it is already correct according to their direct inspection.
- Existing Auth logs show the provider hand-off was initiated successfully (302 from `/authorize`, provider `gitlab`) and then a 404 for `GET /callback/oauth/authorize`, with the production GitHub Pages site as the referrer. This logged path does not match the expected Supabase callback path `/auth/v1/callback`; the cause remains unresolved and cannot be attributed to the GitLab Redirect URI based on current evidence.
- Next diagnostic: obtain the exact hostname and path shown in the browser address bar on the 404 page (do not request or share any query string, OAuth code, state, or tokens), and correlate a fresh reproduction with Supabase Auth logs. Confirm whether the failing 404 is served by GitLab or Supabase and whether the user tested production GitHub Pages or the Vercel preview.
- No OAuth settings or secrets were changed. PR #42 remains open and unmerged; production remains unchanged.


### Screenshot evidence: GitLab flow lands on Supabase-hosted 404 (2026-11-17)
- User supplied a screenshot from the failed GitLab sign-in. The in-app browser address bar visibly shows the Supabase domain (`supabase.co`) and the page body says `404 page not found`. The address bar is visually truncated and does not expose the full path.
- Queried Supabase Auth logs again. A new failed attempt at `2026-11-17T18:57:44Z` shows: `GET /authorize` with provider `gitlab`, HTTP 302, then `GET /callback/oauth/authorize`, HTTP 404. The referrer is `https://yabu528.github.io/Pylearn/`, confirming this attempt originated from the production GitHub Pages site, not the Vercel preview.
- The previous log pair at 18:47:47–48Z shows the same sequence. The 18:57:44Z event aligns with the user's screenshot time (21:58 Ethiopia, UTC+3).
- User independently confirmed that the GitLab OAuth application's Redirect URI already exactly equals `https://vzgbxoxscmlmacxciwze.supabase.co/auth/v1/callback`. The GitLab-side URI is therefore not the proven cause; do not ask the user to change it.
- The 404 is served on the Supabase project domain at a path that is not the documented `/auth/v1/callback`. Supabase's normal flow is browser -> `/auth/v1/authorize` -> GitLab -> `/auth/v1/callback` -> app redirect. The observed `/callback/oauth/authorize` request is anomalous. Exact redirect Location and effective Auth provider config are not exposed by the available logs, so root cause is still undetermined.
- Frontend code uses the normal Supabase JS call `signInWithOAuth({ provider: "gitlab", options: { redirectTo: window.location.origin + window.location.pathname } })`; provider ID is correct. The shared handler is used by other social providers.
- Next: inspect the Supabase project's GitLab provider configuration and any provider URL/override setting (without exposing or changing secrets), plus Auth URL/site URL configuration. Do not change the GitLab Redirect URI or production code until the malformed path is explained. Re-test on preview after the root cause is identified.
- PR #42 remains open and unmerged; production frontend unchanged.


### Button and touch-feedback polish (2026-11-18)
- User reported that tapping the three-dot menu on the mobile site produced a bright blue rectangular highlight that looked like a hyperlink selection rather than a deliberate button interaction. They confirmed the same visual behavior affected buttons throughout PyLearn.
- Screenshot review showed the highlight on the top-right menu control on the user's Android phone. The issue is consistent with the browser's native WebKit tap-highlight overlay, which had not been explicitly styled.
- Added a shared interaction layer in root `style.css` to disable the native tap-highlight overlay on buttons, links, and button-like controls; standardize native button appearance and touch handling; provide a restrained one-pixel press response; and keep a clear keyboard-only focus-visible outline for accessibility.
- Added a subtle neutral surface response for icon controls and prevented hover-only styling from sticking on touch devices. Existing button colors, labels, dimensions, click handlers, menu behavior, and feature logic were not intentionally changed.
- Updated the stylesheet cache-busting version in root `index.html` so browsers request the new CSS.
- Work is isolated on `fix/button-tap-feedback-20261118`. Production `main` has not been changed. Device verification is pending; inspect the Vercel preview on the user's Galaxy A15 before merging.

### Landing-page progress statistics UX polish (2026-11-18)
- User reviewed the mobile landing-page screenshot and correctly identified that the four raw progress values (XP, lessons, day streak, badges) looked visually scattered and did not read as a cohesive progress component.
- Source inspection found the root cause in the landing-page .stats CSS: it used a plain flex row with a 30px gap, while each value/label pair had no shared card surface, icon, consistent width, or visual grouping. The numbers therefore floated independently and the spacing varied with each label's intrinsic width.
- Updated root index.html on feature branch fix/hero-stats-20261118: retained the existing live DOM IDs (xp, done, streak, badgeCount) so the current progress-rendering JavaScript continues to update the same values; added small decorative icons, clearer labels, and an accessible label for the group.
- Updated root style.css: replaced the loose row with consistent stat tiles; desktop uses four equal columns, while mobile uses a balanced two-column/two-row grid. Each tile has a restrained panel surface, subtle border, rounded corners, aligned icon, consistent value typography, and readable secondary label. The layout remains responsive and does not change XP, lesson, streak, badge calculations, persistence, or gamification logic.
- Updated the stylesheet cache-busting query in root index.html to hero-stats-20261118-1.
- Exact commits: HTML e24f2344e078c621072e21cd3e878c305d93172d; CSS 2c042cfd75264dad87b0073bf3174b7ba5c5bd21.
- Status: source changes committed to the isolated feature branch. No browser/device visual test has yet been performed; the next required step is a Vercel Preview deployment and user inspection on the Samsung Galaxy A15. Do not claim the visual issue is fixed until that test is reported successful. Production main remains unchanged.
- Design rationale: the mobile 2×2 layout makes each metric independently scannable, gives all four values equal visual weight, and uses icons only as quick visual cues rather than relying on color or irregular spacing.


### Landing-page learning journey redesign (2026-11-18)
- User rejected the first statistics-card iteration after testing the preview; feedback was that merely putting four metrics into separate cards did not deliver the stronger UX expected for a primary landing-page feature.
- Reframed the component as one unified "Your learning journey" progress panel rather than four equal metric cards.
- Main hierarchy: prominent XP total; beginner learning-path completion count and percentage with a live progress bar; two supporting achievements (day streak and badges) in a compact footer separated by a divider. The design uses the existing PyLearn dark palette, restrained blue accent, consistent typography, and a single shared surface.
- Added a welcoming zero-progress message and dynamic progress copy for in-progress and completed states. Progress bar exposes an accessible progressbar role and aria-valuenow.
- Preserved existing IDs and calculations for xp, done, streak, and badgeCount. Added heroProgressBar, heroProgressText, heroProgressTrack, and progressEncouragement updates inside the existing render path, driven by the same computed completion percentage. No XP, lesson, streak, badge, auth, or persistence logic changed.
- Responsive behavior: compact two-column XP/progress arrangement on wider screens; intentional vertical stacking of XP then path progress on mobile; streak and badge achievements remain in one tidy supporting row.
- Updated root index.html, style.css, and script.js on feature branch fix/hero-stats-20261118. Stylesheet cache version is learning-journey-20261118-2.
- This supersedes the rejected four-card treatment. It is not merged to production. Next: inspect the updated Vercel Preview on Android and iterate based on the user's screenshot/feedback. Do not describe it as accepted or complete until the user verifies it.


### Smart Python playground indentation UX (2026-11-29)
- User approved a beginner-focused improvement to the existing root/home-page Python playground after identifying indentation as a major learning frustration.
- Work is isolated on `ux/smart-python-indentation-20261129`; production `main` is unchanged.
- Updated root `index.html` to place the existing editor textarea in an accessible editor surface with synchronized line-number gutter, a concise “4 spaces · Auto-indent on” indicator, and screen-reader keyboard guidance. Existing editor ID and run controls are preserved.
- Updated root `script.js` with four-space automatic indentation after Python compound-statement headers (`if/elif/else`, loops, `try/except/finally`, `with`, `def`, `class`, `match/case`, and supported async headers); automatic outdent when pressing Enter after `else:`, `elif:`, `except:`, or `finally:`; Tab / Shift+Tab indentation for a line or selection; indentation-aware Backspace; smart Home; synchronized line numbers; and preserved Ctrl/Cmd+Enter execution.
- Existing Pyodide worker, Python execution, program input, output, lesson loading, and clear controls were not intentionally changed. The line gutter is presentation-only; it does not alter submitted Python source.
- Updated root `style.css` with a compact line-number gutter, subtle indentation guides, four-space tab sizing, and mobile layout adjustments. No editor library or additional runtime download was introduced.
- Cache-busted the root stylesheet URL to `smart-indentation-20261129-1`.
- Static validation completed: JavaScript parses successfully; source checks confirm line-number wiring, Enter indentation, block-header recognition, compound-keyword outdent, Tab/Shift+Tab, line-gutter styles, starter/clear/load line-number refresh, and stylesheet cache version.
- Manual browser testing has not yet been completed. Required preview checks on the user's Samsung Galaxy A15: nested if/else and elif; nested for/while loops; functions and classes; try/except/finally; Tab and Shift+Tab on single and selected lines; Backspace/Home; long lines and scrolling; mobile Enter behavior; starter/load/clear; Ctrl/Cmd+Enter; Python output and Program Input. Confirm no horizontal page overflow, theme mismatch, or regression in the editor layout.
- Do not merge until the preview is deployed, the user has tested it on the phone, and the user explicitly approves the merge.


### Smart Python editor correction — 2026-11-29

The first indentation implementation was reported as partially broken in mobile testing. The correction on branch `ux/smart-python-indentation-20261129` addresses the confirmed causes and adds the requested editor UX changes:

- Nested block detection now trims leading indentation before checking Python block headers. This fixes the failure where an indented `if` inside a function did not trigger another indentation level.
- Multi-line paste now formats wholly unindented Python snippets by inferring indentation from block headers and clause dedents. Already-indented pasted snippets are left unchanged.
- The editor toolbar is simplified to a neutral “Python editor” label plus “Starter code” and “Clear”; instructional clutter is removed from the visible workspace.
- The editor textarea now has explicit mobile touch scrolling, momentum scrolling, and bounded viewport sizing.

**Still requires user verification on Android preview:** nested function/if/else and loop indentation, pasting unindented multi-line snippets, scrolling long code by touch, and checking that the editor remains comfortable at mobile width. No merge to production has been made.

### Smart Python editor — corrective pass 2 (2026-11-29)

User reported the prior preview appeared unchanged. Inspection identified a concrete deployment/cache issue: index.html still referenced the old script.js query version (gitlab-sign-in-20261117-1), so browsers could reuse cached pre-feature JavaScript even though the branch contained newer code. This pass changes both asset query versions so the browser must request the current editor assets.

Changes on ux/smart-python-indentation-20261129:
- Cache-busts both script.js and style.css with smart-editor-20261129-2.
- Keeps nested block recognition based on trimmed Python source, so indented if/loop/function headers still trigger another four-space level.
- Adds multi-line paste formatting for flat, unindented examples. It detects block headers and common function calls after their definitions; already-indented paste is preserved.
- Reworks editor sizing so the textarea itself is the single scroll surface, with Android touch scrolling enabled and the gutter following its scroll position.
- Removes the visible mode/status label, duplicate clear action, and extra tips panel. The toolbar is reduced to Starter and Clear; the footer retains Run and Load lesson.
- No production merge.

Verification performed: JavaScript syntax validation and code-level fixture checks are required before user retest. Android touch scrolling and actual Pyodide execution still require a real device/browser check.

### Mobile editor visible-help regression — 2026-11-29

The user's latest Samsung Galaxy A15 screenshot showed the full keyboard/accessibility instruction sentence rendered visibly underneath the code-writing area. This was the exact reason the preview looked unchanged and cluttered, despite the prior removal of the visible tips panel.

Root cause confirmed by source inspection: the HTML wrapped the sentence in `<span id="editorHelp" class="sr-only">`, but the current stylesheet had no `.sr-only` rule at all. The class name alone does not visually hide an element. The browser therefore rendered the complete sentence as ordinary text. This was not a Pyodide failure or a cache issue; the screenshot showed the updated editor controls, but the accessibility-only text was accidentally visible.

Correction committed on `ux/smart-python-indentation-20261129`:
- Added the standard robust visually-hidden `.sr-only` CSS utility (1px clipped element, hidden visually, still exposed to assistive technologies).
- Did not remove the HTML help text, because it is useful to screen-reader users.
- Did not change editor behavior, Python execution, indentation logic, or the visible toolbar.
- Production `main` remains untouched.

Source commit: `aa781266195e7d95e479c95f5b7cc8b40fbb173b`
Source blob (`style.css`): `3390f89472454b376f1dc392b9639ee3a4006837`

Required verification on the actual Android preview: the instruction sentence must no longer appear between the code editor and Run buttons; the editor, Starter/Clear, Run Python, Load lesson, and output must remain visible and functional. The help sentence must remain available to screen readers. No real-device retest has yet been performed by the assistant.


### Reopened Android editor failures — virtual keyboard indentation and scroll containment (2026-11-29)

The user explicitly reported that the prior CSS-only fix did not address the main outstanding problems: the code-writing area did not scroll on their phone, and the indentation fixes still did not work in actual use. Do not treat the earlier JavaScript fixture tests as proof of working Android behavior.

#### Confirmed source issue and correction: Android Enter input path
The editor previously handled Enter only in a keydown listener. Android/Samsung virtual keyboards can deliver line breaks through the beforeinput event (insertLineBreak / insertParagraph) without a usable keydown Enter event. In that case the smart-indentation code is bypassed and the browser inserts a plain newline. This is a plausible platform-specific reason the desktop-style keydown tests passed while the user's phone did not.

Correction in script.js:
- Extracted newline insertion and indentation into insertPythonEditorNewline(editor).
- Kept the physical keyboard keydown handler, now calling the shared function.
- Added a beforeinput fallback for insertLineBreak and insertParagraph; it prevents the browser's plain newline and calls the same smart-indentation function.
- Preserved Tab / Shift+Tab, Backspace, Ctrl/Command+Enter, paste formatting, line numbers and execution code.
- Verified source contains the fallback in the deployed script.

Relevant commits:
- Initial Android virtual-keyboard handler: 0053e49077705c4ae7228b01ca1f5778c3d0570f (blob ca01ef8eb1e3948a01e14c294e6fd38a1ae7e3d7)
- Corrected escaping in newline helper: 4554b1719d4172508279725d9ae987013a508ddd (blob 6bb6b2b4516febf9a529bdce54fdb1f1903fb2fc)

#### Confirmed source issue and correction: mobile textarea scroll area
Earlier CSS attempted height:100% on the textarea within a grid container but did not explicitly constrain the grid's row track. This can allow intrinsic sizing to interfere with a child scroll container. The latest CSS now explicitly sets:
- grid-template-rows: minmax(0,1fr) on .editor-code-wrap;
- the gutter and textarea into the same explicit grid row;
- min-height:0, max-height:100%, overflow-y:auto, and -webkit-overflow-scrolling:touch on the textarea;
- touch-action:pan-y and overscroll-behavior-y:contain;
- the mobile height and grid dimensions in the small-screen media query.

Commit: 7322014aaf32a7f85269857425920eab272c30d1
CSS blob: 89a4a8d60463674882e61ce9c1c41767a50e79a6

This is a structural CSS correction, but actual touch scrolling on the user's Samsung A15 remains unverified until the user tests it.

#### Cache bust
Changed both asset query versions in index.html from smart-editor-20261129-2 to smart-editor-20261129-3, ensuring the phone requests the latest JS and CSS instead of reusing an earlier cached response.
Commit: fd718ddea7ea0b8a1bdc396bdd60adac76eec758
HTML blob: 0967b45c2dc37a62e7df93eb8138ed8f6401bbf1

#### Tests actually performed
- A Node.js fixture test reproduced the current paste-formatting function and confirmed an unindented nested def / if / else / function-call snippet is formatted as expected.
- A Node.js fixture test reproduced the shared newline insertion logic and confirmed sequential Enter after def inserts four spaces, then Enter after nested if inserts eight spaces.
- Vercel preview deployment for CSS commit 7322014 reached READY (dpl_9EBsJHw73kPLCDizAFV5Ea8suXk2).
- Vercel deployment for JS commit 4554b171 reached READY (dpl_G5cSL9uZ4HvBQd1wMiJPC4gwzFGS).
- The latest HTML cache-bust commit fd718d was still BUILDING at the time of this note; check deployment state again before sharing its URL.
- No actual Samsung A15 touch-scroll, virtual-keyboard, paste, or Pyodide run has yet been verified by the assistant. Do not claim those device tests passed.

#### Current outstanding user acceptance tests
Use only the latest READY deployment after commit fd718d completes:
1. Enter a 30-line program in the editor, then swipe vertically inside the code-writing area. The textarea itself must scroll and the whole page must not be the only scrolling surface.
2. On the Samsung keyboard, type def greet(name):, press Enter, type if name:, press Enter. The next line must be indented eight spaces. Type a body, then else:; it must align with if.
3. Paste an unindented nested function example and verify it formats.
4. Run the example and verify output.
5. Confirm lesson loading, Starter, Clear, and output panel still work.

Do not merge to production. User has not approved a merge. Do not ask them to repeat broad test suites; first request only the smallest focused checks needed to establish whether these two specific fixes now work.


### Expanded Python smart-indentation engine — 2026-12-04

The user clarified that the playground should indent Python generally, not only recognize if/else. The previous helper was a short keyword regex and could not handle broader Python syntax or multiline expressions. This is a substantial feature request; do not describe the editor as a full Python formatter or claim complete Python grammar support.

Implemented on feature branch ux/smart-python-indentation-20261129:
- Added a lightweight Python-aware lexical scanner that ignores colons and comment markers inside quoted strings and tracks open brackets while respecting escaped characters and triple-quoted strings.
- Expanded compound-suite header recognition to def, class, if, elif, else, for, while, try, except, finally, with, async def/for/with, match, and case.
- Added clause alignment/outdent behavior for elif, else, except, finally, and repeated case clauses.
- Added continuation indentation for open parentheses, square brackets, and braces; aligns continuation lines under the first argument when present, otherwise uses a four-space continuation.
- Keeps indentation unchanged while the cursor is inside a triple-quoted string.
- Reworked Enter to calculate indentation from the current lexical context rather than only checking whether the immediately previous line begins with if/else.
- Existing Tab / Shift+Tab selection indentation and Android beforeinput Enter path remain.
- Pasted unindented multi-line code is handled with the expanded suite headers and clause keywords; already-indented pasted code is preserved.

Commits:
- Initial lexical and syntax helper rewrite: 2041f8da3101ed044c98262fd250e36cb03711b7 (blob c457a6e147c19b3eb75f9483e485da75ded59a02)
- Corrected regex/string escaping: 840c86ba7cbd3452a916c521f554c2c50701cfc9 (blob 7841aa4ec9574291b1f5734bbbba8caf636ae81d)
- Enter handler uses context-based indentation: f73af14f9cc0f625018a50077f04d341ec3add63 (blob 12247de3307dd202d9e5a51e0e35ab8fc7119a26)
- Corrected escaped-backslash handling in lexical scanner: 84a7e6ac504fea2ede6705337ddf2b6145cd7afa (blob 81d5d31765142941d05a3932657f49e3f591b1cd)
- HTML cache key refresh: c3d83ed85e913d8c9504ab70aeb1c2bb90400bed (blob 4d9480b10109e49c8b9e06c27e50b41cf87fea93)

Important verification caveat:
- The current indentation engine is a purpose-built lightweight lexical/heuristic editor helper, not CPython's parser or a complete formatter. It does not guarantee correct formatting for every legal Python construct, especially complex nested match/case clauses, semicolon suites, explicit line continuations, multiline f-strings, or ambiguous pasted code.
- No live Samsung keyboard test or actual Python execution test has yet been performed for this expanded engine.
- Before sharing a preview, check Vercel deployment READY, fetch the deployed HTML/JS, and inspect the exact served script.
- The user expects real broad support; do not pretend a few if/else examples prove completion. Test at least functions/classes, loops, try/except/finally, with, match/case, async suites, multiline bracket continuations, comments/strings, blank-line dedent, paste, and Android virtual keyboard.
- Do not merge to production; user has not approved it.

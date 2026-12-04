# PyLearn Mobile

Native Android-first PyLearn application built with Expo, React Native, TypeScript, and Expo Router.

## Current implementation

- Isolated under `/mobile`; the existing root website remains untouched.
- Expo SDK 57 dependency line and TypeScript strict mode.
- Five working Expo Router tabs: Home, Learn, Practice, Projects, and Profile.
- Shared screen shell and visual tokens for consistent mobile layouts.
- Home navigation cards link to the corresponding app areas.
- The Learn area now contains a typed, offline curriculum module sourced from the existing website's `main/script.js` lesson model.
- Fourteen source lessons are available with their original titles, explanations, analogies, code examples, objectives, and quiz questions.
- Each lesson has a native detail route, readable code sample, objectives, an interactive multiple-choice knowledge check with feedback/retry, and a next-lesson link.
- All 14 lessons now include step-by-step explanations, common mistakes, and quick recaps. Eight lessons use the website's existing `deepData` material; the Functions lesson's guided explanation is derived from its existing lesson objectives, key idea, example, and challenge.
- The first five foundation lessons retain the website's 15 optional ungraded practice tasks, with starter code, hints, and revealable sample solutions. No new practice tasks were invented for the other nine lessons; the optional-practice section is hidden when a lesson has no tasks.
- Practice tasks are educational prompts only; no Python code execution or XP is connected.
- Lesson opens, best quiz pass, and explicit lesson completion are now stored locally on the device using AsyncStorage. This is device-only progress, not account sync.
- All 14 lessons remain accessible; progress does not lock later lessons.
- XP, streaks, achievements, Supabase Auth, and cloud progress remain disconnected. The mobile app does not call Production reward endpoints.
- Lesson content is bundled with the app; opening lessons does not require downloading a Python runtime.
- No Supabase credentials, production configuration, or user data are included.

## Local development

From this directory:

```sh
npm install
npx expo start
```

Open the project with an Expo Go version compatible with SDK 57. For standalone release APK validation, use the repository's public GitHub Actions workflow; do not assume paid cloud build services are free.

## Verification boundary

- The all-14 guided-learning build was user-reported as installed and tested on a Samsung Galaxy A15; the user confirmed the remaining lessons showed their guided features.
- This local-progress implementation has not yet been built or device-tested. Wait for the new GitHub Actions run and then verify persistence, quiz scoring, explicit completion, app restart, and all-14 lesson access on the Galaxy A15.
- The public GitHub Actions workflow is the intended no-cost validation path; no paid EAS build or paid Supabase resource is used.

## Next implementation stages

1. Build and validate local progress with GitHub Actions, then test on the Galaxy A15.
2. Complete the Dev-only synthetic reward verification matrix and authenticated verifier tests.
3. Review mobile authentication, deep links, session storage, and account-switch behavior before connecting Supabase Auth.
4. Design safe cross-device progress sync only after the reward and legacy website rollout boundary is approved.
5. Design the Python playground only after a safe, zero-cost execution approach is established.

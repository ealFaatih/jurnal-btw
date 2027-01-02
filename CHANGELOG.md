# Changelog — Jurnal Btw

## Unreleased — Phase 5.2 local profile persistence (complete)

- Added a typed database access interface and a local profile repository using parameterized queries against the existing v1 schema. Onboarding creates one profile. Settings edits the same row.
- Startup waits for the profile read before routing. A failed read offers retry. A failed write keeps the draft and the last saved greeting. Language and theme remain session preferences.
- Verified baseline `1a7f587`. Type checking, lint, npm tree and Expo compatibility checks passed. Expo Doctor passed 20/20 checks. All 29 Node tests passed, including five new profile repository tests with SQLite.
- Simulated startup, save, retry, double submission and greeting changes with mocked hooks and native controls across both languages and themes. Metro served the Expo Go manifest and Android bundle with HTTP 200.
- Final checks passed for TypeScript, lint, the npm tree, Expo compatibility, Expo Doctor (20/20) and Node tests (29/29). Both npm audits reported the same five moderate and two high findings tracked in the dependency review.

### Phase 5.2 Android device tests

The owner confirmed all 12 tests passed in Expo Go on a Redmi Note 11 and approved closing Phase 5.2. Coverage included name validation, Unicode and trimming, onboarding, double tap, Android Back, profile persistence after Reload, profile editing, Today greeting updates, offline saving, profile persistence after restart, UI regression and accessibility. [Individual results](docs/TASKS.md#uji-profil-tersimpan-di-android)

## Unreleased — Security audit and dependency remediation (complete)

- Verified the owner's manual `npm audit fix` against `3870921`. The lockfile updates node-forge 1.4.5 to 1.7.0, the TypeScript ESLint copy of minimatch 11.0.22 to 11.0.33 and @isaacs/nonrecursive-glob-match 1.1.10 to 1.1.15. Expo SDK 58 and all direct dependency versions match the baseline.
- Full audit counts fell from nine to seven affected packages. Both full and production audits now flag five moderate and two high packages. The high findings affect domutils and its parent css-select. Expo fingerprinting still resolves minimatch 10.2.6.
- Type checking, lint, npm tree validation, Expo compatibility, all 20 Expo Doctor checks and all 24 Node tests passed.
- The owner confirmed that Android regression testing with the updated lockfile went smoothly overall in Expo Go on a Redmi Note 11 after running `npm.cmd start -- --clear`. The owner approved closing the audit milestone.
- Scheduled a review of the [remaining risks and mitigations](docs/TASKS.md#risiko-tersisa) during Phase 11 and a fresh assessment of the release lockfile before the Phase 12 APK build.

## Unreleased — Phase 5.1 SQLite database foundation (complete)

### Added
- Installed expo-sqlite 58.0.20 for Expo SDK 58. A dedicated connection enables and verifies foreign keys before opening the app.
- Added an atomic schema v1 migration with eight empty STRICT tables, five explicit indexes and three triggers. The schema protects routine history, local calendar dates, UTC timestamps and positive safe integer IDR amounts.
- Added bilingual startup, retry and unsupported-version messages. Unknown schemas and failed migrations stop startup without resetting the database. Sample data stays isolated. Profile and preferences remain session-only.

### Verification
- Verified baseline `959aa30` on main, origin/main and GitHub. Type checking, lint, npm dependency tree and Expo compatibility passed. Expo Doctor passed 20/20 checks.
- All 24 tests passed in three time zones. Eleven database tests exercised SQLite 3.53.3 through a Node adapter, including transaction rollback, repeat initialization, integrity and reopening a temporary file.
- Twelve startup simulations passed with mocked native components, hooks and Expo connection opening. Metro served the Expo Go manifest and Android bundle with HTTP 200. The project owner reported that Phase 5.1 testing went smoothly overall in Expo Go on a Redmi Note 11. The report covers the test session as a whole.
- npm audit reported six moderate and three high findings in existing dependencies. The lockfile adds only expo-sqlite and await-lock. The production dependency tree retained five moderate and three high findings. The high findings involve node-forge in Expo tooling and domutils through css-select in the SVG dependency tree. The app uses local SVG primitives. Dependency remediation awaits separate approval.

## Unreleased — Phase 4.5 main application screens complete

### Added
- Today shows a personal greeting, the device date, daily progress, a read-only checklist, the current streak and an expandable routine schedule.
- Journal groups entries by event date. Expand an entry to read the body and check the category and local recording time.
- Finance switches between daily, Monday–Sunday, monthly and yearly expense views. Each sample period shows matching integer IDR totals, category bars and transactions.
- Statistics shows daily and per-activity streaks, a weekly completion chart and a calendar with a list layout for narrow screens or larger text.
- Settings retains profile editing, language and appearance controls. It now shows reminder, backup and restore availability, the app name, version and session information.

### Scope
- Each data tab starts empty. Development builds offer independent, explicitly labeled fictional previews. Pending actions are marked unavailable. The session profile and preferences still reset on Reload. SQLite persistence remains planned for Phase 5.

### Verification
- Verified baseline `6be9fc1` on main, origin/main and GitHub. Type checking, lint, the npm tree and Expo SDK compatibility passed. Expo Doctor passed 20/20 checks.
- All 13 Node tests passed in each of three time zones. A React simulation with mocked native components and Expo TabRouter passed 12 scenarios, 684 renders and 84 Back actions. The minimum tested text contrast was 4.81:1 across both themes.
- Metro served the Expo Go manifest and Android bundle with HTTP 200.
- Repeated type checking, lint, npm dependency and Expo SDK checks before commit. Expo Doctor passed 20/20 checks. All 13 Node tests passed in each of three time zones.
- A separate React simulation with mocked native components verified preview isolation in 32 scenarios across the four data tabs, both languages, both themes and development mode on and off.

### Phase 4.5 Android device tests

The project owner reported that Phase 4.5 testing went smoothly overall in Expo Go on a Redmi Note 11. The owner confirmed that Add controls and persistent record storage were unavailable as designed. Individual test outcomes were not supplied.

The owner approved closing Phase 4.5 and Phase 4 (UI/UX Development), committing and pushing the changes.

## Unreleased — Phase 4.4 onboarding and local profile complete

### Added
- Added a session-only profile provider and a typed store interface. Phase 5 will persist the profile, language and theme through SQLite.
- Added bilingual onboarding with a display name, language and appearance choices. The shared form trims names, rejects blank input and accepts up to 40 Unicode code points.
- Protected the five tabs until profile creation. Get Started opens Today with a personal greeting. Settings updates the same profile. A full reload starts a new session.

### Verification
- Verified baseline `5d27e82` on local main, origin/main and GitHub. Type checking, lint, the dependency tree and Expo compatibility checks passed. Expo Doctor passed 20/20 checks.
- Seven Node tests passed. A React simulation with mocked native inputs and Expo's TabRouter exercised 12 scenarios, 360 renders and 72 back actions.
- Metro served the Expo Go manifest and Android development bundle with HTTP 200.
- Type checking, lint, the npm dependency tree and Expo package compatibility passed again before commit. Expo Doctor passed 20/20 checks. All four localization tests and three profile tests passed.

### Phase 4.4 Android device tests

The project owner confirmed that all checks passed in Expo Go on a Redmi Note 11, reported no issues and approved the commit and push.

- Onboarding, name validation, language and theme choices, personalized greetings and profile editing worked.
- Android Back kept onboarding out of navigation history after profile creation.
- The keyboard, scrolling, rotation, safe areas, text resizing and TalkBack worked.
- A full Reload started a fresh session with an empty profile, the device language and the system theme.

Target release v1.0.0

## Unreleased — Phase 4.3 bilingual localization complete

### Added
- Bundled separate Indonesian and English dictionaries with i18next and react-i18next. Expo Localization supplies the primary device language on initial load. Unsupported or missing values fall back to English.
- Added Application Language in Settings. Selecting Bahasa Indonesia or English updates all five tabs, descriptions, theme options and accessibility labels in place. The app name and user-authored content retain their original wording.
- Added a session-only `LanguagePreferenceStore` interface. A full reload reads the device language again. Phase 5 will persist language and appearance preferences using SQLite.
- Added locale-aware date and integer IDR formatters. Calendar dates retain the same day across time zones.

### Verification
- Verified the Phase 4.2 baseline `c0f4290` on `main` and `origin/main`. TypeScript, lint, the npm dependency tree and Expo SDK compatibility checks passed. Expo Doctor passed 20/20 checks.
- Four Node tests passed in each of three time zones. They cover language fallback, dictionary parity, date validation and IDR formatting.
- A local React simulation with real i18next and Expo's TabRouter passed 175 render states, 45 live language switches and 700 back actions. Device inputs and native UI were simulated.
- Metro returned HTTP 200 for the Expo Go manifest and Android development bundle. The bundle contained all 22 navigation, language and appearance strings across both locales.
- Type checking, lint, dependency checks, Expo Doctor and localization tests passed again before commit. The owner approved the commit and push.

### Phase 4.3 Android device tests

The project owner confirmed all 12 checks passed in Expo Go on a Redmi Note 11 and reported no bugs. The last two rows record the language and theme outcomes of one Reload test.

| No. | Observation | Result |
| --- | --- | --- |
| 1 | The app started in the phone’s language. | Pass |
| 2 | Switching between Bahasa Indonesia and English worked. | Pass |
| 3 | All five tabs updated immediately without a reload. | Pass |
| 4 | The name Jurnal Btw stayed the same. | Pass |
| 5 | Light and Dark modes continued to work. | Pass |
| 6 | Android Back worked. | Pass |
| 7 | Large text and scrolling worked. | Pass |
| 8 | Rotation and safe areas worked. | Pass |
| 9 | TalkBack read the labels correctly. | Pass |
| 10 | Language switching worked offline after the app loaded. | Pass |
| 11 | Reload restored the device language. | Pass |
| 12 | Reload restored the system theme. | Pass |

## Unreleased — Phase 4.2 light and dark themes complete

### Added
- Added an app-wide theme context and a session-scoped `ThemePreferenceStore` interface. The initial selection is System Default. A full reload or restart resets the session. SQLite persistence is planned for Phase 5.
- Added a labeled Appearance radio group in Settings with Light Mode, Dark Mode and System Default, including Indonesian and English copy.

### Changed
- Reused the Phase 4.1 palettes and brand colors. The selected theme drives all five screens, navigation, text, status bar icon style and SVG illustrations. Only System Default follows device appearance changes.
- Shared the safe area and scroll container between the four screen shells and Settings.

### Verification
- Verified the `Add design system and navigation` baseline (`441fb9b`) on local `main` and `origin/main`.
- Passed TypeScript, lint, `npm ls --all`, `npx expo install --check` and `npx expo-doctor@1.21.9` (20/20).
- Exercised 132 theme states across five tabs using a local React renderer with simulated native components, device appearance, screen dimensions and locales. The tested text color pairs had minimum contrast ratios of 5.15:1 in Light Mode and 8.50:1 in Dark Mode.
- Local Metro served the Expo Go manifest and Android development bundle with HTTP 200. The bundle contained the theme provider and all 18 navigation and appearance labels in Indonesian and English.
- Re-ran type checking, lint, the npm dependency tree check, Expo SDK compatibility checks and Expo Doctor (20/20). The React regression simulation also passed again across all five tabs.

### Phase 4.2 Android device tests

The project owner confirmed all ten tests passed in Expo Go on a Redmi Note 11, reported no bugs and approved the Phase 4.2 commit and push.

| Test | Result |
|---|---|
| System Default follows changes to the device theme | Pass |
| Light Mode stays light when the device theme changes | Pass |
| Dark Mode stays dark when the device theme changes | Pass |
| Theme consistency across all five tabs | Pass |
| Icons, illustrations and status bar match the theme | Pass |
| Android Back | Pass |
| Text size | Pass |
| Screen rotation and safe areas | Pass |
| All three theme options are reachable | Pass |
| Reload restores System Default | Pass |

## Unreleased — Phase 4.1 design system and navigation complete

### Added
- Added shared Light and Dark color, spacing, typography and radius tokens. Android appearance follows the system theme.
- Added five Expo Router tabs with labeled icons, an active indicator, safe area handling and scrollable screen shells. The device locale selects Indonesian or English labels.
- Installed SDK-compatible versions of Expo System UI, Expo Localization and React Native SVG. Icons and illustrations are local assets.

### Changed
- Standardized project documentation on the Jurnal Btw name and retained the release target and planning decisions.
- Extended ignore rules for credentials, local backups, diagnostic files and generated bundles.

### Verification
- Verified the `Initialize Expo project` baseline (`4aee8dc`) on local and remote `main`.
- Passed TypeScript, lint, dependency tree and Expo SDK compatibility checks. Expo Doctor passed 20/20 checks.
- Local Metro served the Expo Go Android manifest and development bundle with HTTP 200. The bundle included all five tab titles in both languages.
- Checked 120 screen compositions with simulated React Native hooks and layout inputs. Verified text contrast against the theme tokens and tested 54 ignored paths.
- Re-ran TypeScript, lint, `npm ls --all`, `npx expo install --check` and Expo Doctor (20/20). All checks passed.

### Android device tests
The project owner confirmed all eight tests passed in Expo Go on a Redmi Note 11 and approved the Phase 4.1 commit and push.

| Test | Result |
|---|---|
| Navigation across all five tabs | Pass |
| Active tab indicator | Pass |
| Android Back | Pass |
| Reload | Pass |
| Light Mode | Pass |
| Dark Mode | Pass |
| Text size | Pass |
| Screen rotation | Pass |

## Unreleased — Phase 3 project initialization complete

### Planning baseline
- Verified `Add initial project planning` (`2e2acf7`) on local `main`, `origin/main`, and the public GitHub repository `ealFaatih/jurnal-btw`.
- Recorded approval of the Jurnal Btw proposals, including expense-only tracking, positive integer IDR amounts, Monday–Sunday weeks, editable categories, category charts, five navigation tabs, theme tokens, routine history, and local backup handling.
- Recorded the owner’s plan to create the final logo in Figma and added Git ignore rules for personal data, databases, backups, dependencies, credentials and signing keys.

### Android foundation
- Extracted `expo-template-default@58.0.41` in a temporary directory. Copied its TypeScript configuration and placeholder icon, adapted the project manifests, and confirmed all eight Markdown documents matched the baseline before documentation edits.
- Set the display name to `Jurnal Btw` and the slug to `jurnal-btw`. Added a single Expo Router route for the Android smoke test. Android application ID selection is pending.
- Installed Expo 58.1.5, Expo Router 58.1.2, React Native 0.88.2 and React 19.3.0 using Node.js 24.19.0 and npm 11.17.0. Pinned React DOM to the SDK-compatible React version to resolve a peer dependency conflict.
- Added ignore rules for generated Expo and native files. Verified all 21 test paths with `git check-ignore`.

### Verification
- Passed `npm ls --all`, `npm run typecheck`, `npm run lint`, `npx expo install --check` and `npx expo-doctor@1.21.9` (20/20 checks).
- Verified the Android manifest name, slug and SDK 58 runtime with local Metro in Expo Go mode. The Android development bundle returned HTTP 200 and contained the test screen title.
- Rechecked the public Expo configuration, dependency tree, TypeScript, lint, SDK compatibility and Expo Doctor (20/20) before closing Phase 3.

### Android device tests
The project owner confirmed both tests in Expo Go on a Redmi Note 11 and reported no errors. Android and Expo Go versions are unknown.

| Test | Result | Observation |
|---|---|---|
| Android First Launch Test | Pass | The screen displayed **Jurnal Btw** on first launch. |
| Reload Test | Pass | The screen still displayed **Jurnal Btw** after Reload. |

## Jurnal Btw planning (2026-12-23)

### Changed
- Adopted the name Jurnal Btw and proposed `jurnal-btw` for the repository and `jurnal-btw.apk` for distribution.
- Updated all eight planning documents. README is bilingual; AGENTS and CHANGELOG are English; planning files are Indonesian with English technical terms.
- Set agreed brand colors #1B6B93 and #A2FF86 with light/dark theme guidance.
- Clarified journal event date, creation timestamp and last-edit timestamp.
- Added a proposed finance tab while retaining calendar history through Statistics.
- Updated roadmap, schema, acceptance criteria, privacy safeguards and test checklist.

### Added
- Financial Tracker: expense CRUD, proposed editable categories, daily/weekly/monthly/yearly summaries and category distribution.
- Proposed IDR integer storage, Monday–Sunday calendar weeks and period boundary tests.
- Extended local backup/restore scope to financial data.

### Retained
- Android APK, public source repository, offline-first SQLite, local name profile, Indonesian/English UI, light/dark themes, recurring routines, daily/activity streaks and local reminders.
- Existing React Native + Expo + TypeScript stack and supporting libraries; zero additional cost target.
- Separate Git milestones with verification and user-authorized push.

### Status
Documentation revised for user review. No application implementation, repository changes, build, test run, or release is performed by this documentation revision. Proposed defaults are identified in the relevant documents.

## Earlier planning
- Initial product requirements, architecture, database proposal, design and roadmap.
- Planning discussions clarified model usage, journal dates and brand colors.

# Changelog — Jurnal Btw

Target release v1.0.0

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

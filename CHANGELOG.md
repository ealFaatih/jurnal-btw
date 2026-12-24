# Changelog — Jurnal Btw

These entries track planning and project setup.

## Unreleased — Phase 3 planning baseline

- Recorded user approval of the Revision 3 technical proposals, including expense-only tracking, positive integer IDR amounts, Monday–Sunday weeks, editable expense categories, category charts, five navigation tabs, theme tokens, routine history, and local backup handling.
- Recorded that the project owner will create the logo in Figma.
- Added the initial Git ignore rules for private data, local databases, backups, dependencies, credentials, signing keys, and build artifacts.
- Inspected the workspace and initialized the local Git repository on `main`. Verified the active GitHub CLI account `ealFaatih`. GitHub CLI could not find `ealFaatih/jurnal-btw`.
- The first commit, creation of the public GitHub repository, and push are pending user approval. Expo initialization and device verification are pending.

## Unreleased — Planning Revision 3 (2026-12-23)

### Changed
- Renamed wacana btw to Jurnal Btw; proposed folder/repository slug is jurnal-btw and APK filename is jurnal-btw.apk.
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

## Earlier planning (wacana btw)
- Initial product requirements, architecture, database proposal, design and roadmap.
- Planning discussions clarified model usage, journal dates and brand colors before Revision 3.

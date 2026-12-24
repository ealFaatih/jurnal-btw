# Codex project instructions — Jurnal Btw

## Scope and source of truth
- Read README.md and docs/PRD.md, DESIGN.md, DATABASE.md, ROADMAP.md, TASKS.md, and CHANGELOG.md before doing work.
- Follow the latest explicit user-approved decisions. Mark proposed defaults separately. Ask before altering requirements, stack, architecture, scope, or destructive data behavior.
- Work on one approved phase/task at a time. This documentation package is not authorization to initialize, implement, publish, or build the app.
- Establish the planning baseline before initializing Expo. Obtain explicit approval before making the initial commit, creating the public GitHub repository, or pushing to it.
- Inspect existing workspace and Git status; preserve unrelated work. Never overwrite an existing Expo project or delete untracked files without permission.
- Keep code, identifiers, and commit messages in English. README is bilingual; AGENTS and CHANGELOG are English; PRD, ROADMAP, DESIGN and TASKS are Indonesian; DATABASE is Indonesian with English technical terms.

## Architecture and implementation
- Keep React Native + Expo + TypeScript + Expo Router + Expo SQLite; follow the agreed supporting libraries in README. Do not introduce a server, online authentication, analytics, sync, new framework or paid dependency without approval.
- Separate UI, domain logic, and data access. Use typed interfaces, parameterized SQL, foreign keys, versioned migrations and transactions. Validate user input and imported data. Avoid destructive migrations.
- Treat local dates as calendar dates, UTC timestamps as instants. Preserve routine history and make occurrence generation idempotent. Implement streaks and expense totals from persisted records, not mutable counters.
- Store IDR expenses as positive integer rupiah values; do not use floating-point money. Use explicit date boundaries for summaries.
- Keep Financial Tracker limited to expenses. The project owner will create the logo in Figma.
- Centralize theme tokens (#1B6B93, #A2FF86) and translations (id/en). Do not translate user-entered text; use accessible contrast and labeled controls.
- Keep reminders local, request permission appropriately and handle denial. Reconcile scheduled reminders after edits and restore; verify Android/native limitations on the appropriate build.
- Never log or commit actual names, journals, expenses, backups, databases, credentials, signing keys, .env secrets or user-specific screenshots. Use synthetic fixtures. Review .gitignore before staging. Do not treat local profile as a security boundary.

## Work cycle
1. Confirm phase, expected outcome and acceptance criteria.
2. Explain the intended changes briefly; implement only approved scope.
3. Run relevant type checking, linting, automated tests and device smoke tests as applicable. Report exact commands, results and any missing tests; never claim unrun checks passed.
4. Review diff and staged files for scope, sensitive data, regression risk and documentation consistency.
5. Update TASKS.md and CHANGELOG.md with verified status; update other docs when an approved decision changes.
6. Make a small descriptive Git commit for each verified milestone; push to the intended public repository only after review and user authorization. Verify the commit and push result; never force push.
7. Explain changes, files, test evidence, limitations and the next step to the beginner developer in Indonesian.

## Release
Target Android APK for direct sharing without required Play Store publication. Prefer Expo Go for early testing; use a development/preview build for native features when needed. Confirm current EAS free quota and build configuration before spending it. Never incur charges without approval. Retain the same application ID and signing key for upgrade compatibility; keep signing credentials out of Git. Test upgrade, offline launch, backup/restore and installation on Android before claiming release readiness.

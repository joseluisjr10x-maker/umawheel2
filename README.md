# UmaWheel 2.0

UmaWheel 2.0 is the modernization of the original UmaWheel project for PC and Android.

## Principles
- Preserve original features and improve them deliberately.
- Keep the legacy project unchanged until its behavior is audited.
- Develop on feature branches; keep `main` stable.
- Validate desktop and Android before release.
- Use versioned data migrations and portable JSON backups.

## Planned stack
- Vite + TypeScript for the shared web application.
- Select the Android platform adapter after inspecting the existing Android Studio project.
- IndexedDB/local persistence behind a storage abstraction.

## Current phase
Architecture preparation. The legacy web archive and Android Studio project still need a source-level audit before migration decisions are finalized.

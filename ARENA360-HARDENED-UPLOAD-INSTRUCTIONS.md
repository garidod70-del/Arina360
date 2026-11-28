# ARENA 360 hardened branch — upload step

The branch `arena360-hardened-apk` is prepared with two GitHub Actions workflows:
- `.github/workflows/android-apk.yml` — extracts the hardened archive and builds an ARM64 debug APK.
- `.github/workflows/ci.yml` — extracts the same archive, then runs type-check, safety tests, Vite build, and dependency audit reporting.

## One required upload by the repository owner

Upload the exact file `ARENA360-HARDENED-ANDROID-BUILD-UPDATED.zip` to the **root** of this branch and commit it. Do not replace the original `main` branch or the old `arena-360.zip`.

The Android workflow starts automatically when that ZIP is committed. It expects the archive to contain `work/package.json` and extracts `work/` into the build workspace.

## Backend configuration

Add repository variable `ARENA360_API_BASE_URL` with the real HTTPS API URL when the backend has been deployed. If it is absent, the APK can still build for UI testing, but API-dependent login, booking and payment features will not connect.

## Expected artifact

After a successful Actions run, download artifact `ARENA-360-HARDENED-ARM64-DEBUG-APK`. This is a debug-signed installable APK for device testing, not the signed Play Store AAB.

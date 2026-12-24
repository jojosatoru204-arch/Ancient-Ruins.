# Ancient Ruins — Android build

The M1 game source is in `www/`. A GitHub Actions workflow builds a debug APK.

## Build APK
1. Push this project to the `main` branch.
2. Open **Actions** → **Build Android APK**.
3. Wait for the workflow to finish successfully.
4. Open the run and download the `ancient-ruins-debug-apk` artifact.

The current M1 HTML imports Three.js from jsDelivr, so an internet connection is required for that CDN resource. This workflow creates a debug APK, not a Play Store-signed release APK.

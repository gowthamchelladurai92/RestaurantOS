EAS build & Play Store / App Store preparation

This document explains how to prepare and run EAS builds for Android (APK/AAB) and iOS (IPA) and what you need for Play Store / App Store submission.

Prerequisites

- An Expo account. Create at https://expo.dev/signup
- eas-cli installed and logged in locally:

```bash
npm install -g eas-cli
eas login
```

- A Google Play developer account (for publishing to Play Store).
- An Apple Developer Program account (for App Store distribution).

Update `app.json`

- Replace `owner` with your Expo username.
- Replace `android.package` and `ios.bundleIdentifier` with your app ids, e.g. `com.yourcompany.restaurantos`.

EAS setup (run locally)

1. Install and login to EAS:

```bash
npm install -g eas-cli
eas login
```

2. Configure Gradle signing/credentials (EAS can manage these for you during build):

```bash
# starts interactive flow to configure credentials
eas credentials
```

3. Run a preview build (quick validation):

```bash
eas build -p android --profile preview
```

4. Run a production build (AAB recommended for Play Store):

```bash
eas build -p android --profile production
```

After build finishes you get a URL with the artifact to download.

Play Store upload

- Use the generated AAB from EAS and upload it to Play Console.
- Fill in store listing, screenshots, and content rating.

App Store upload

- Use EAS to create an IPA and then upload via Transporter or via App Store Connect if using EAS Submit.
- App Store requires additional metadata and screenshots.

Security and credentials

- Do not share your Apple/Google credentials. When running EAS builds you will authenticate locally; I can prepare files but you must run `eas login` locally.

If you want me to prepare `app.json` with your real package ids and owner, provide the ids and Expo username and I will update the file now.

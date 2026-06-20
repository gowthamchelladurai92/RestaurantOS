RestaurantOS — Expo troubleshooting and QR testing guide

This repository is an Expo React Native app. You had issues testing the app from a physical device with Expo Go and a QR code. This README provides concrete steps to get QR testing working and explains common network pitfalls.

Quick checklist

- Ensure Expo CLI is installed: `npm install -g expo-cli` (or use `npx`)
- Ensure your phone and dev machine are on the same Wi‑Fi network for LAN mode
- If using a physical device, do not use `localhost` in API URLs — replace with your computer's local IP (e.g. `http://192.168.1.42:3000`)
- Use Tunnel mode (`expo start --tunnel`) if networks/ports block LAN

Steps to run the app locally

1. Start your backend (the example uses port 3000). If you don't have a backend, run a small mock server:

```bash
# from project root (macOS / zsh)
# install http-server globally if needed
npm install -g json-server
# create a small db.json file (in a separate folder or adjust path)
echo '{ "orders": [] }' > db.json
json-server --watch db.json --port 3000
```

2. Start Expo in LAN mode (preferred when phone and machine share Wi‑Fi):

```bash
npm run start
# or
expo start --lan
```

3. Open the Expo Dev Tools in your browser (automatically opened by `expo start`) and scan the QR code with the Expo Go app.

Network and API URLs

- On simulators/emulators:
  - iOS simulator: `http://localhost:3000` works
  - Android emulator: use `http://10.0.2.2:3000`
- On a physical device: use your machine's LAN IP. Find it with:

```bash
ifconfig | grep inet
# or use
ipconfig getifaddr en0
```

- If the phone cannot reach your machine due to firewall or different subnets, use Tunnel mode:

```bash
expo start --tunnel
```

Expo Go and native modules

- This project uses only standard React Native and Expo packages. Avoid adding custom native modules unless you do a standalone build or use EAS Build.

If you still see failures

- Check the phone can open `http://<YOUR_IP>:3000/orders` in the phone browser.
- If it can't load, the problem is network or server. If it can load but the app fails, check console logs from `expo start` and use `adb logcat` (Android) or Xcode (iOS) for native logs.

Contact

If you want, I can:
- update the fetch URL in code to use an environment variable and example `.env` loader,
- add a tiny mock server and test script inside the repo,
- or convert the app to use Supabase/remote DB so you don't need a local backend.

Publish the privacy policy (quick, free)
------------------------------------

I added a simple privacy page at `docs/privacy-policy.html`. You can publish it via GitHub Pages, Netlify, or Vercel immediately. Here are the steps and URLs you will use in Play Console.

1) GitHub Pages (fast):

  - Push your branch to GitHub.
  - In your repository settings enable GitHub Pages from the `main` branch `/docs` folder.
  - The page will be available at: `https://<your-github-username>.github.io/<repo-name>/privacy-policy.html`

  Example: if your GitHub username is `gowthamdevops92` and the repo is `RestaurantOS`, the URL will be:
  `https://gowthamdevops92.github.io/RestaurantOS/privacy-policy.html`

2) Netlify (recommended for production):

  - Sign in to Netlify and pick "New site from Git" → Connect your GitHub repo.
  - Set build command: (none) and publish directory: `docs`.
  - After deploy, you'll get a Netlify URL you can use as the Privacy Policy URL in Play Console.

3) Vercel:

  - Sign in to Vercel and import the GitHub repo.
  - Set output directory to `docs` and deploy. You will get a Vercel URL to use.

If you'd like, I can enable a GitHub Pages workflow that deploys `docs` automatically on push. Want me to add that workflow for instant publishing?
I added a GitHub Actions workflow that deploys the `docs` folder to the `gh-pages` branch on every push to `main`. After you push, the privacy policy will be available at:

`https://<your-github-username>.github.io/RestaurantOS/privacy-policy.html`

Note: replace `<your-github-username>` with `gowthamdevops92` when you push, or with your actual GitHub username.

Publishing to stores (Play Store / App Store) — prep steps
-----------------------------------------------------

You said you do not yet have Google Play or Apple Developer accounts and you don't have an Expo account. Here's the minimal path to get a professional publish:

1) Create accounts
  - Google Play developer account (one-time fee). URL: https://play.google.com/console
  - Apple Developer Program (requires enrollment). URL: https://developer.apple.com/programs/
  - Expo account: `npm install -g eas-cli` then `eas login` or create one at https://expo.dev/signup

2) Configure app identifiers
  - Edit `app.json` and replace `com.yourcompany.restaurantos` with your real reverse-domain ids.
  - Replace `owner` with your Expo username in `app.json`.

3) Set up EAS and credentials
  - Install EAS CLI:
    ```bash
    npm install -g eas-cli
    eas login
    ```
  - Configure credentials when prompted during `eas build`. EAS can manage signing keys for you, or you can provide your own.

4) Run a production build (example Android APK):
  ```bash
  eas build -p android --profile production
  ```

  - After the build completes you'll get a URL to download the APK/AAB. For Play Store, upload the generated AAB to Play Console.

5) App Store (iOS)
  - iOS builds require an Apple developer account and certificates. Use EAS to manage them. You'll need an App Store Connect record and an Apple account to submit the app for review.

Notes on timelines
 - Expo Publish (shareable via Expo Go): minutes after testing — no accounts required.
 - APK via EAS (installable Android file): ~30–90 minutes for first-time setup (including credential setup) plus build time.
 - Play Store / App Store public listing: requires store account setup, listing preparation, and review time (hours to days).

If you want, I can:
 - Create or update `app.json` with your real package ids once you provide them.
 - Walk you through creating the required accounts and perform the EAS build (you'll need to authenticate locally for security when eas asks for credentials).
 - Run the build and return the APK link; note: EAS builds run remotely and require your Expo account.

Next immediate step
 - If you want a production APK today: create an Expo account and I will guide you through `eas build` (you must run `eas login` locally so the build is associated with your account). I can prepare all config files now.



# SETUP — status of Phase 0 prerequisites

Everything is **free** (no credit card anywhere). All accounts/projects are
**new and separate from baalot**.

## ✅ Done (Claude did these via CLI, June 12 2026)

- [x] **GitHub** — public repo created: https://github.com/adole-nx/wardrobe
- [x] **Firebase project** — `wardrobe-new-sabbath` (Spark plan), display name
      "Wardrobe": https://console.firebase.google.com/project/wardrobe-new-sabbath/overview
- [x] **Firebase Web app** registered — App ID
      `1:244998036987:web:e3b97067a23f597ab6ff5e`
      (full `firebaseConfig` retrievable anytime via
      `firebase apps:sdkconfig WEB --project wardrobe-new-sabbath`)
- [x] **Vercel** — account logged in; new projects created at deploy time.

## 👤 Daniel's remaining clicks (CLI can't do these)

- [ ] **Enable the Firestore API** (1 click): open
      https://console.developers.google.com/apis/api/firestore.googleapis.com/overview?project=wardrobe-new-sabbath
      and press **Enable** — then tell Claude, who creates the database (`nam5`)
      from the CLI.
- [ ] **Enable sign-in methods** (2 toggles):
      https://console.firebase.google.com/project/wardrobe-new-sabbath/authentication/providers
      → enable **Email/Password** and **Google**.
- [ ] **Cloudinary** — cloudinary.com → free signup → note your **cloud name**
      → Settings → Upload → add **unsigned upload preset** named `wardrobe-cutouts`.
- [ ] **Gemini API key** — aistudio.google.com (logged in with your Google
      account) → Get API key → create for project — save the key somewhere safe;
      Claude will put it in Vercel env at deploy time.

> Lazy option: install the **Claude in Chrome** extension and Claude can do all
> four of these in your browser while you watch (you'd only type passwords).

## Needed by week 2 (can wait)

- [ ] **Hugging Face** — free account (rembg Space for native background
      removal; the website does it in-browser and doesn't need this).
- [ ] **Firebase service-account key** (for Vercel functions) — generated at
      deploy time: Project settings → Service accounts → Generate new private
      key. Never commit the JSON.

## Explicitly NOT needed (deferred to New Sabbath's commercial launch)

- Google Play developer account ($25 one-time)
- Apple Developer Program ($99/year)
- Any payment provider (Stripe / Paystack / Flutterwave)

## Where the secrets will live (reference for build time)

| Secret | Lives in |
|---|---|
| `firebaseConfig` web values | app `.env` as `EXPO_PUBLIC_FIREBASE_*` (safe to expose — protected by Firestore rules) |
| Firebase service-account JSON (base64) | Vercel env `FIREBASE_SERVICE_ACCOUNT_B64` (server only) |
| Gemini API key | Vercel env `GEMINI_API_KEY` (server only — never in the app) |
| Cloudinary cloud name + unsigned preset | app `.env` as `EXPO_PUBLIC_CLOUDINARY_*` (unsigned presets are designed for client use) |

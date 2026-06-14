# PRD — wardrobe: Digital Wardrobe & 3D Outfit Planner

**App name:** `wardrobe` (working name — final branding later) · **Brand:** **New Sabbath** (Daniel's clothing brand — this app is its long-term platform)
**Author:** Daniel
**Date:** June 12, 2026 (rev 3.1 — decisions locked: independence from baalot, Shopify-reference design, scan flow, navigation spec, Spark-only Firebase)
**Target:** Stardance Challenge (GitHub x Hack Club), June–September 2026 → ~15 weeks
**Status:** Planning complete — awaiting "go" for Phase 0 (see SETUP.md for account prerequisites)

---

## 1. Vision

A **mobile app (iOS + Android) and website** where you scan the clothes you
already own, dress a **3D avatar with your body shape** in them to see the fit
before wearing it, get outfit suggestions based on weather and your ratings, and
let friends rate and vote on your fits. The platform doubles as **New Sabbath's
brand experience**: the app suggests New Sabbath pieces *into* users' outfits —
selling through outfit-building instead of plain browsing.

> "Make a fit without actually wearing it."

## 2. Goals

1. Ship a polished, working app **on Android, iOS, and web from one codebase**
   before the Stardance deadline (late September 2026).
2. Keep running costs at **$0** — free tiers and open-source only.
3. Public GitHub repo.
4. **3D dressing room is the centerpiece.**
5. **Brand-ready:** New Sabbath catalog integration ships in v1 (wishlist, no
   checkout yet); architecture prepared for payments later.
6. **Design quality is a feature**: Shopify-grade polish (§9), built with
   Claude's design skillset — not default-looking screens.
7. **Navigation must be instantly understandable** — stylish, but a first-time
   user never wonders where anything is.

## 3. Hard Constraints

- **Independent of baalot.** No code, config, Firebase project, Vercel project,
  or files shared with or copied from baalot. Reason beyond cleanliness:
  wardrobe is a **public open-source repo** while baalot is private/commercial —
  copying baalot code in would leak protected work. Everything (Firebase init,
  auth store, serverless functions) is written fresh from standard patterns.
  Only general architecture experience carries over (Expo + Firebase + Vercel
  functions works well).
- **Firebase Spark (free) plan only** — Auth + Firestore. No Blaze, no credit
  card, no Firebase Storage → images live on **Cloudinary free tier**.

## 4. Non-Goals (v1) → see §13 Roadmap

Only two stay out, both research-grade with no free solution:
- **Exact 3D reconstruction of a garment from one photo.** §8 explains the
  substitute that delivers the same value.
- **Cloth physics / draping simulation.**

Payments/checkout: post-Stardance roadmap (§13), architecture prepared now.

## 5. Target Users

- **Primary:** teens/young adults planning outfits from clothes they already own.
- **Primary (business):** New Sabbath customers — the brand store converts
  outfit-builders into buyers.

---

## 6. Features

### F1 — Closet + Clothes Scanning (MVP core)
The closet is filled by **scanning**, not form-filling:

- **App (native):** in-app camera **scan screen** — framing guide overlay
  ("lay the item flat, fill the frame") → capture → instant background-removed
  cutout → AI tags appear → confirm. **Batch mode:** keep snapping item after
  item, confirm all at the end — onboard a whole closet fast.
- **Website:** webcam scan with the same guided UI (getUserMedia), plus
  drag-and-drop / file upload as an equal first-class path. Same pipeline.
- **Auto-tagging by AI vision:** category (top / bottom / shoes / headwear /
  socks / outerwear / accessory), subcategory (t-shirt, hoodie, cargo pants…),
  dominant colors, warmth 1–5, formality. Every tag user-correctable.
- Rate each item **1–10**; closet grid with filters (category, color, warmth,
  rating) and search; times worn / last worn tracking.
- Stretch later: label/barcode capture for brand items.

**Critical UX rule:** scan → cutout → auto-tag → confirm in ~5 seconds per item.
Upload friction is what kills closet apps.

### F2 — 3D Avatar & Dressing Room (the centerpiece)
- **3D mannequin** (rotate / zoom), **4–6 body shapes** (MakeHuman-generated).
- **Dress the avatar in your clothes**: base garment meshes (tee, hoodie, jacket,
  jeans, cargo pants, shorts, skirt, sneakers, cap) pre-fitted per body shape;
  the app bakes **your photo's colors and front print onto the mesh** — the 3D
  shirt wears your shirt's actual design.
- Layering (top + bottom + shoes + headwear), live swapping, save fits,
  **3D snapshot (PNG)** for sharing.
- Fallback **2D fit-board collage** mode for weak devices and quick shares.

### F3 — Smart Suggestions (MVP core)
- Weather via device location (manual city fallback).
- Rules engine v1: warmth vs. temperature, prefer high-rated, avoid recently
  worn, basic color compatibility. "Today's fit" with reasons
  ("18°C and cloudy — light hoodie weather, and you rated this one 9/10").
- v2: Gemini stylist — closet + forecast → outfits with reasoning.
- One tap: load any suggestion onto the 3D avatar.

### F4 — Friends & Fit Votes (social)
- Add friends (username / invite link).
- Share a fit → friends **rate 1–10** and comment.
- **Fit polls**: "shirt with trousers or skirt?" — friends vote, results live.
- Friends-only feed. (Stretch: friends edit your fit and send back a version.)

### F5 — New Sabbath Brand Store (core, v1 = no checkout)
- New Sabbath catalog: each piece photographed once, pre-mapped to a garment
  mesh + texture → **wearable on every user's avatar**.
- Suggestion engine mixes the user's closet + the catalog: "keep your cargo
  pants — swap your tee for this New Sabbath shirt", previewed in 3D.
- "Add to fit" → wishlist + "notify me" (checkout post-Stardance, §13).
- Admin path for adding catalog items (can start as a script).

### F6 — Stretch (pick what fits in week 14)
- **Ready Player Me** selfie avatar — face that looks like you on the mannequin.
- **AI photo try-on** (Gemini image editing) — a photo of the real you wearing it.
- **Image-to-3D** (Hunyuan3D / TripoSR on HF Spaces) — spin single items in 3D.

---

## 7. Platform & Tech Stack — all free

**Platform decision:** **one Expo codebase → Android + iOS + web.**
React Native + `react-native-web` via expo-router gives all three targets from
one repo. Backend-for-secrets: **Vercel serverless functions** (new, separate
Vercel project — nothing shared with baalot).

| Layer | Choice | Free tier / license | Notes |
|---|---|---|---|
| App framework | **Expo (React Native) + TypeScript + expo-router** | OSS | one codebase → Android, iOS, web |
| Web target | **react-native-web** (built into Expo) | OSS | deployed to Vercel |
| Styling | **NativeWind v4** (Tailwind for RN) | OSS | design tokens in `tailwind.config`; same classes on native + web |
| Beauty kit | **react-native-reanimated + moti**, **expo-blur**, **expo-linear-gradient**, **@expo-google-fonts** | OSS | motion + polish layer |
| API layer | **Vercel serverless functions** (Hobby) | free | holds Gemini/Cloudinary secrets |
| Auth | **Firebase Authentication** — **Email/Password + Google only (v1)** | free (Spark) | more providers later if needed |
| Database | **Firebase Firestore** | free (Spark) | security rules; offline persistence built in |
| Realtime (polls/feed) | **Firestore `onSnapshot`** | free | |
| Image storage | **Cloudinary** free tier | free, no card | locked in — Spark-only Firebase means no Firebase Storage |
| Background removal (web) | **`@imgly/background-removal`** in-browser WASM | free | |
| Background removal (native) | **rembg on a Hugging Face Space** via `/api/cutout` | free | imgly's WASM is web-only |
| 3D engine | **Three.js via React Three Fiber** (`@react-three/fiber` + `expo-gl` on native, drei) | OSS | same scene code on web and native |
| 3D bodies | **MakeHuman** | OSS, CC0 exports | 4–6 body shapes → GLB |
| 3D garments | **MakeHuman community assets (CC0)** + Quaternius/Sketchfab CC0 + Blender | free | pre-fitted to MakeHuman bodies — the key unlock |
| AI vision tagging / stylist / try-on | **Gemini API free tier** | ~1,500 req/day | via Vercel functions |
| Weather | **Open-Meteo** | free, no key | |
| Image compression | expo-image-manipulator / browser-image-compression | OSS | protect storage quota |
| Repo / CI | GitHub (public) + Actions; **EAS Build free tier** for APK builds | free | required for Stardance |
| Design | **Claude design skillset** (frontend-design / high-end-visual-design) | — | §9 |

**Total monthly running cost: $0.**

### Distribution honesty (one-time costs, not running costs)
- **Web:** free on Vercel — everyone can use it day one.
- **Android:** free via direct APK (EAS Build free tier); **Google Play = $25
  one-time** when ready.
- **iOS:** **App Store = $99/year** — during Stardance, iPhone users use the
  website; the store listing waits for New Sabbath's commercial launch.

### Free-tier guardrails
- Compress every image client-side (WebP, ≤1000 px) before upload.
- Cache Gemini tag results; never re-tag the same image.
- Firestore: pagination, offline persistence, listener hygiene.
- Garment GLBs ship as static assets (Draco/meshopt-compressed) — no quota used.
- Rate-limit try-on / image-to-3D per user per day.

---

## 8. Architecture

```
Expo app (Android / iOS / web — one codebase)
 ├─ SCAN flow: camera/webcam → compress → cutout
 │     ├─ web:    @imgly/background-removal (in-browser)
 │     └─ native: POST /api/cutout → rembg on HF Space
 │     └─ cutout WebP → Cloudinary (unsigned preset)
 ├─ React Three Fiber scene (expo-gl on native, WebGL on web)
 │     ├─ body GLB (chosen shape) + garment GLBs from bundled assets
 │     └─ CanvasTexture: user's cutout baked onto garment UV front panel
 │        (native fallback: /api/texture composites server-side)
 ├─ Firebase SDK → Auth (Email+Google), Firestore (rules), onSnapshot realtime
 └─ Vercel serverless functions (secrets live here):
        /api/tag       → Gemini vision (auto-tagging)
        /api/stylist   → Gemini text (suggestions v2)
        /api/cutout    → rembg HF Space proxy (native bg removal)
        /api/texture   → server-side texture compositing fallback
        /api/tryon     → Gemini image edit (stretch)
        /api/item3d    → HF image-to-3D (stretch)
        /api/weather   → Open-Meteo proxy (cache 30 min)
```

Principle: everything that can run on-device runs on-device; the server only
holds keys and does what devices can't. That keeps it $0.

### Navigation / routing (expo-router)

**App — bottom tab bar, 5 tabs, Scan emphasized in the center:**

```
1. Home    — Today's fit (weather + suggestions), friends feed & polls
2. Closet  — grid, filters, search
3. SCAN    — center, prominent button → camera scan flow (batch mode)
4. Studio  — 3D dressing room + saved fits
5. Shop    — New Sabbath store, try-on-avatar, wishlist
```

- Profile/settings via avatar button in the header (not a tab).
- Deeper screens (item detail `/item/[id]`, poll `/poll/[id]`, fit detail)
  push on top of their tab's stack.

**Website — left sidebar (collapsible to icons), same names so knowledge
transfers between app and site:**

```
Home · Closet · Scan · Studio · Fits · Friends & Polls · Shop
─ bottom of sidebar: Profile / Settings
```

- Sidebar items always show **icon + label** (no mystery-meat icons);
  active item highlighted with the accent color.
- expo-router renders tabs on small screens and the sidebar layout on
  web/wide screens — **same route names everywhere**
  (`/home`, `/closet`, `/scan`, `/studio`, `/shop`, …).

### 3D asset pipeline (one-time content work)
1. **MakeHuman**: 4–6 body shapes → GLB.
2. **Garment library**: CC0 clothes from MakeHuman community assets (auto-fit
   to MakeHuman bodies) + Quaternius/Sketchfab; fit/simplify in **Blender**;
   consistent UV front panels → `/assets/models/garments/{type}/{shape}.glb`.
3. **Runtime texturing**: dominant colors + cutout drawn onto the front UV
   region. Generic 3D shape, *your* garment's real look.
4. v1 library: tee, hoodie, jacket, jeans, cargo pants, shorts, skirt,
   sneakers, cap.
5. **New Sabbath catalog items go through the same pipeline once** — every
   catalog piece wearable on every user's avatar.

Skill note: budget a few days learning MakeHuman + basic Blender during
phase 1 — content work in parallel with coding.

### Firestore data model

```
users/{uid}                  username, avatarUrl, bodyShape, location, rpmAvatarUrl?
users/{uid}/garments/{id}    imageUrl, cutoutUrl, category, subcategory, meshType,
                             colors[], warmth, formality, rating, tags[],
                             timesWorn, lastWornAt, source('closet'|'brand'),
                             brandItemId?, createdAt
users/{uid}/outfits/{id}     name, occasion, bodyShape,
                             items[{garmentId, meshType, slot, textureParams}],
                             previewUrl, createdAt
friendships/{id}             userA, userB, status
sharedFits/{id}              ownerId, outfitId, previewUrl, caption, createdAt
sharedFits/{id}/feedback/{uid}   rating, comment, createdAt
polls/{id}                   ownerId, question, options[{outfitId, previewUrl}], expiresAt
polls/{id}/votes/{uid}       optionIndex, createdAt
brandItems/{id}              name, price, imageUrl, cutoutUrl, meshType, category,
                             colors[], warmth, productUrl, inStock
wishlists/{uid}/items/{id}   brandItemId, outfitId?, createdAt
```

Security rules: own-data only; social rows visible to accepted friends;
one vote per user (doc id = uid); brandItems public-read, admin-write.

---

## 9. 3D strategy & honesty ladder (decision record)

| Rung | What | Status |
|---|---|---|
| 1 | 3D mannequin, body shapes, orbit controls | **In scope (phase 2)** |
| 2 | Avatar dressed in base meshes textured from *your* photos | **In scope (phase 3)** |
| 3 | RPM selfie face ("looks like you") | Stretch |
| 4 | Image-to-3D spin view of single items | Stretch |
| 5 | Photo → exact 3D garment replica + cloth physics | **Roadmap (§13) — research-grade, no free solution exists** |

Rung 2 + AI photo try-on together give rung 5's user value: *shape* preview in
3D + *realism* preview on your actual photo.

---

## 10. Design — New Sabbath visual identity

**Direction (locked):** **Shopify-reference commerce modern** — Shopify
(Polaris-style) as **~89% reference**: clean, familiar, trustworthy,
commerce-grade polish. The remaining ~11% is New Sabbath personality
(accent color + brand-moment typography). No existing brand assets — identity
designed from scratch with Claude's design skills (frontend-design /
high-end-visual-design) at the start of phase 0, **before any screens are built**.

- **Palette:** white cards on very-light-gray canvas (`#FFFFFF` on `#F6F6F7`),
  near-black headings, mid-gray secondary text; **one strong brand accent** for
  CTAs/highlights (starting point: Shopify-green `#008060`; New Sabbath's own
  accent chosen during phase 0); semantic success/warn/error colors.
- **Typography:** Inter (or Inter Tight) everywhere — bold confident headings,
  regular body, clear hierarchy; a brand display font reserved for logo/brand
  moments only.
- **Surfaces:** rounded cards (8–12 px), soft layered shadows, clean dividers;
  clothing cutouts sit on white cards like product listings.
- **Components:** Shopify-style buttons (solid accent primary, subtle
  secondary), polished inputs, badges/pills for tags (warmth, category), clean
  bottom tab bar (mobile) / labeled sidebar (web).
- **Motion:** smooth and functional — soft fades, gentle scale on press, springy
  drag feedback in the dressing room. Polished, never flashy.
- **Navigation principle:** stylish but instantly understandable — labeled icons
  always, max 5 mobile tabs, obvious names, one-tap reach to every core action.
- **Light-first**; dark mode optional later.
- **Build order:** design tokens file → core components → hero screens first
  (3D dressing room + closet grid set the tone) → remaining screens.

---

## 11. Milestones (15 weeks: June 12 → late September 2026)

| Phase | Weeks | Deliverable |
|---|---|---|
| **0 — Setup + Design** | wk 1 | Public repo; Expo (router, NativeWind) + Firebase Auth (Email+Google) + Firestore + Cloudinary wired; Vercel functions live; **web deployed**; design tokens + app shell with the 5-tab / sidebar navigation |
| **1 — Closet + Scan** | wk 2–4 | Scan flow (camera + batch on native, webcam + drag-drop on web) → cutout → Gemini auto-tag → confirm → grid. *Parallel: learn MakeHuman/Blender, produce body GLBs.* |
| **2 — 3D foundation** | wk 5–6 | R3F dressing room on web + native (expo-gl): body shapes, orbit, lighting, snapshot-to-PNG |
| **3 — 3D dressing** | wk 7–9 | Garment library, photo→texture baking, layered dressing, save fits. *Hardest phase — wk-8 checkpoint: if texture baking stalls, ship solid-color garments and move on.* |
| **4 — Suggestions** | wk 10–11 | Open-Meteo + rules engine + "Today's fit" + Gemini stylist |
| **5 — Social** | wk 12–13 | Friends, sharing, ratings + comments, realtime polls |
| **6 — New Sabbath store** | wk 14 | Catalog (seeded with real New Sabbath pieces), try-on-avatar, swap suggestions, wishlist |
| **7 — Polish + ship** | wk 15 | Bug bash, perf, **Android APK via EAS Build**, demo video + README for Stardance submission |

Each phase ends deployed/usable. If phase 3 overruns, the store (wk 14)
compresses to catalog + wishlist without swap suggestions. Stretch features
(F6) only happen if a phase finishes early.

## 12. Risks

| Risk | Likelihood | Mitigation |
|---|---|---|
| **Three platforms + 3D + store in 15 wks = the No. 1 risk** | **High** | one codebase; web is the always-working target; native verified each phase, not perfected at the end |
| 3D garment fitting/texturing harder than planned | High | staged rungs, wk-8 checkpoint, solid-color fallback, 2D fit board floor |
| R3F/expo-gl quirks on native (textures, GLB loading) | Medium | web-first within each 3D phase; `/api/texture` server fallback; low-poly assets |
| Blender/MakeHuman learning curve | Medium | parallel with phase 1; community pre-fitted assets |
| Scan friction → empty closets | High | 5-second flow, batch mode, AI prefill |
| Gemini / Firestore / Cloudinary free caps | Medium | caching, pagination, compression, hand-editable tags |
| iOS distribution costs $99/yr | Certain | web covers iPhone users during Stardance; store listing at commercial launch |
| Scope creep | High | this PRD is the contract; new ideas go to §13, not into the build |

## 13. Success Criteria

- Deployed and public before the Stardance deadline: **website live, Android
  APK installable, iOS runnable** (dev build / web).
- New user: sign up → scan 10 items → see their body-shaped avatar wearing
  their own clothes in 3D, within 10 minutes.
- At least 3 real New Sabbath pieces wearable on any user's avatar via the store.
- The two friends from the voice note use it with their real closets.
- Phases 0–6 complete.

## 14. Post-Stardance Roadmap (New Sabbath commercial)

1. **Checkout/payments** — Stripe (or Paystack/Flutterwave depending on market);
   wishlist → cart → order. `brandItems` + `wishlists` are already shaped for this.
2. **Store listings** — Google Play ($25 one-time), Apple App Store ($99/yr).
3. **RPM lookalike avatars / AI try-on** as flagship features if not done in wk 14.
4. **Photo → true 3D garment scan + cloth physics** — revisit yearly; the
   research (and pricing) moves fast.
5. **Final app name / branding** under New Sabbath.
6. Public community (beyond friends-only), brand drops, creator fits,
   label/barcode scanning.

## 15. Open Questions

1. Which market for future payments? (Decides Stripe vs Paystack/Flutterwave —
   no action needed until post-Stardance.)

# Rohan's Apps — Launcher

A light-themed, minimalistic, premium launcher hosted at
**apps.rohan-dhanawade.de**. It shows a card per app and opens each app on its
own subdomain. Built as an installable PWA and wrappable into an Android APK.

- **Subscriptions** → https://subscriptions.rohan-dhanawade.de
- **Canvas** → https://canvas.rohan-dhanawade.de

Stack: Vite + React + TypeScript + Tailwind v4 + `vite-plugin-pwa`.

## Develop

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # type-check + production build to dist/
npm run preview    # serve the production build
```

## Add / edit an app card

Everything is driven by one file: [`src/apps.config.ts`](src/apps.config.ts).
Append an entry — no other changes needed:

```ts
{
  id: 'notes',
  name: 'Notes',
  description: 'Quick markdown notes.',
  url: 'https://notes.rohan-dhanawade.de',
  icon: '📝',
  accent: 'teal', // indigo | rose | teal | amber | violet | sky
}
```

## Icons

PNG icons are generated from the SVG marks (`public/favicon.svg` and
`public/icons/icon-maskable-source.svg`):

```bash
node scripts/gen-icons.mjs
```

## Deploy to GitHub Pages (apps.rohan-dhanawade.de)

1. Push this folder to a GitHub repo.
2. Repo **Settings → Pages → Build and deployment → Source = GitHub Actions**.
3. Push to `main` — [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml)
   builds and deploys `dist/`. `public/CNAME` sets the custom domain.
4. **DNS** at your registrar for `rohan-dhanawade.de`: add a `CNAME` record
   `apps` → `<github-username>.github.io`.
5. Back in **Settings → Pages**, confirm the custom domain and tick
   **Enforce HTTPS** (may take a few minutes to issue the certificate).

## Android APK (TWA via PWABuilder)

Once the site is live over HTTPS:

1. Go to https://www.pwabuilder.com and enter `https://apps.rohan-dhanawade.de`.
2. Choose **Android → Generate Package**. Use package id
   `de.rohan_dhanawade.apps` (must match `public/.well-known/assetlinks.json`).
3. Download the package. It includes a signing key — **keep `signing.keystore`
   and its passwords safe**; you need the same key to publish updates.
4. Open the generated `assetlinks.json` (or the SHA-256 fingerprint shown by
   PWABuilder) and paste the fingerprint into
   [`public/.well-known/assetlinks.json`](public/.well-known/assetlinks.json),
   replacing `REPLACE_WITH_SHA256_FINGERPRINT_FROM_PWABUILDER`. Commit + redeploy.
5. Install the APK on a device. With assetlinks in place it launches
   full-screen with no browser address bar. (Use the `.aab` for Play Store.)

> The TWA is a thin wrapper around the live site, so publishing web changes
> updates the app automatically — no APK rebuild needed unless the icon,
> name, or package id changes.

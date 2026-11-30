# Lilly's apps

Lilly's web apps. Each app lives in its own folder with an `index.html`.

- `index.html`: the start page with links to the apps
- `hello/`: a first example app

New app: create a folder, put an `index.html` in it and add a link on the start page.

## Deploying

Every push to `main` deploys to Vercel. The site is at https://lillysapps.vercel.app

## All apps should be PWAs

Every app should be installable on a phone and work offline. That means each app folder has:

- `manifest.json` with name, icons, `start_url` and `display: standalone`, linked from `index.html`
- icons at 192 and 512 pixels
- a service worker (`sw.js`) that caches the app's files and is registered from `index.html`

## Testing locally

Run `python3 -m http.server` and open http://localhost:8000

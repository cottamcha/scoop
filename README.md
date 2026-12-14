# scoop.

A static Astro website for a UK garden dog waste collection service. The project includes local artwork, a price configurator, a postcode checker, a browser-only calculator, a six-step quote form, a searchable help centre and a separate contact form.

**Preview only.** The default configuration accepts no enquiries, publishes no prices and makes no claims of postcode coverage. There is no third-party tracking. Read [LAUNCH-CHECKLIST.md](LAUNCH-CHECKLIST.md) before connecting real customers.

## Open the site on this PC

Open PowerShell in this directory. This workspace includes a local Node 24 runtime under `.runtime` because the system Node is older. The wrapper uses the local runtime only for the command being run.

```powershell
.\run.cmd run dev -- --host 0.0.0.0
```

Open [localhost on port 4321](http://localhost:4321). Stop the process with Ctrl+C. To keep the preview on this computer only, omit the host option.

## View on a phone

Connect the phone to the same trusted Wi-Fi. Keep the development server running with the host option above. Use the Network address printed by Astro, for example `http://192.168.0.84:4321/` on the current network. If the address changes, run `ipconfig` and use the Wi-Fi IPv4 address. If Windows asks, limit access to your private network. A guest network may isolate devices. File sharing may require HTTPS on a phone. The PNG download works independently of sharing.

## Fresh installation

Use Node 24 and its bundled npm. From the directory containing package-lock.json run the following commands.

```sh
npm ci
npm run dev
```

On this Windows machine, replace `npm` with `.\run.cmd` for the commands below. To restore the local runtime on Windows x64 with an older system Node, run `npm.cmd install --prefix .runtime node-win-x64@24 npm@11`, then `.\run.cmd ci`. The runtime, dependencies, screenshots and production output are ignored by Git.

## Check and build

| Command | Purpose |
| --- | --- |
| `npm run check` | Astro and TypeScript diagnostics |
| `npm test` | Postcode rules, pricing, FAQ matching and calculator unit tests |
| `npm run qa` | Playwright in installed Chrome against the default preview on port 4321 |
| `npm run qa:connected` | Isolated demo build with synthetic areas and a browser-intercepted test endpoint |
| `npm run build` | Static HTML, scripts, images and metadata in dist |
| `npm run preview` | Serve the current build locally |

Run QA with the stock configuration and synthetic data. Set `QA_URL` to the local build preview origin to test that instead. Chrome is the default. To use Playwright Chromium, install it with `npx playwright install chromium` and set `BROWSER_CHANNEL=chromium`. The browser suite saves full pages in `qa/screens/`, a sample certificate in `qa/award.png` and the last run’s issues in `qa/issues.json`. The isolated suite copies project inputs under `.runtime/fixture` and uses port 4367. The tests cover keyboard navigation, FAQ fragments and filtering, contact validation, retry behaviour, responsive layouts and automated accessibility checks. Neither suite needs a real enquiry destination.

## Contact preview

Open /faqs to search answers or /contact to check a message using sample details. The preview button validates entries locally. It never sends them or shows a delivery receipt. Quotes can be enabled independently while contact stays in preview. See [Contact messages](CONTENT-GUIDE.md#contact-messages) for the separate activation switch and payload.

## Deployment

1. Complete the [launch checklist](LAUNCH-CHECKLIST.md). Set the production origin and public form switches in the hosting build environment. Rebuild after changing configuration. Never put secrets in public variables.
2. Select a static host with Node 24 for builds. Use `npm ci && npm run build` and publish only `dist/` at the domain root. Serve directory indexes and use `404.html` for missing URLs, returning a 404 status. Keep a matching same-origin API route available if accepting enquiries.
3. Check the preview deployment with indexing disabled first. Verify receipt storage, HTTPS, mobile sharing, canonical tags, the social image, robots.txt and sitemap.xml before allowing indexing. A blank site origin disables indexing and leaves the sitemap empty.

[CONTENT-GUIDE.md](CONTENT-GUIDE.md) lists the editing locations and endpoint contract. [AGENTS.md](AGENTS.md) explains the design and coding conventions.

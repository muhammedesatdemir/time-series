**Language:** [English](README.md) · [Türkçe](README.tr.md)

# Demrivo Time Series

**Demrivo Time Series** is a studio portfolio for three compact Android arcade games built around time, timing and
high-stakes moment-to-moment decisions. This repository is the standalone public website: it contains the site,
localized product copy and a deliberately small set of marketing images—not game source code or gameplay economy
configuration.

**Live website:** <https://muhammedesatdemir.github.io/time-series/>

## Games

| Game | Product overview | Website | Privacy | Google Play |
| --- | --- | --- | --- | --- |
| **Time Market** | A fictional timing arcade game. Hold to open a simulated position and release to close it; choose between quota-based sessions and an endless market run. It is not a real trading product and uses no real money. | [Game page](https://muhammedesatdemir.github.io/time-series/time-market/) | [Privacy policy](https://muhammedesatdemir.github.io/time-series/privacy/time-market/) | [Google Play](https://play.google.com/store/apps/details?id=com.demrivo.timemarket) |
| **Time Thief** | Tap as a rotating hand enters the target to crack vault locks and preserve the run clock. Includes level progression, an advanced master run and a daily challenge. | [Game page](https://muhammedesatdemir.github.io/time-series/time-thief/) | [Privacy policy](https://muhammedesatdemir.github.io/time-series/privacy/time-thief/) | [Google Play](https://play.google.com/store/apps/details?id=com.demrivo.timethief) |
| **Slow Dodge** | Drag an energy core through a vertical hazard corridor. Releasing the control slows the action but makes the clock more demanding; play through level progression or endless survival. | [Game page](https://muhammedesatdemir.github.io/time-series/slow-dodge/) | [Privacy policy](https://muhammedesatdemir.github.io/time-series/privacy/slow-dodge/) | [Google Play](https://play.google.com/store/apps/details?id=com.demrivo.slowdodge) |

Store URLs are derived from each Android application ID. Listing visibility can vary by country, release track and
publication status; verify public availability before promoting a listing.

## Architecture and engineering

The games are maintained in a separate upstream monorepo. Its shared packages provide reusable capabilities across
the titles; none of those game packages or their implementation sources are copied into this website repository.

- **`game-core`** provides the fixed-timestep simulation loop and shared pause/lifecycle coordination. Simulation
  advances independently of display refresh, which keeps gameplay rules stable across devices.
- **`time-bar`** centralizes the run-clock state and its presentation contract.
- **`audio`** generates effects and synthesized music with Web Audio. Events are scheduled against the
  `AudioContext` clock instead of relying on JavaScript timer precision; this avoids fetching sound-effect files and
  reduces scheduling jitter. Actual audible latency remains dependent on browser and device audio buffers.
- **`ads`** sequences Google UMP consent collection when required before AdMob initialization and ad preloading.
  Transient initialization or network failures do not block the core game flow; ad operations use bounded retry
  backoff.
- **`wallet`** manages local progression and in-game inventory without exposing economy tuning values in this
  repository.
- **`i18n`** supplies language selection and localized message infrastructure.
- **`native-shell`** provides Android-shell integrations such as lifecycle, back-navigation and haptics.

Rendering is tuned for constrained Android WebViews as well as newer devices. Canvas backing resolution uses
reported hardware-concurrency and memory hints to select a bounded DPR (never above 2), reducing fill cost on
entry-level devices. In Time Market, DOM-based HUD updates are separated from the frame-by-frame rendering path
and rate-limited to 30 updates per second. The shared simulation uses a fixed 60 Hz step; the renderer can
interpolate independently between simulation steps.

The upstream monorepo verification suite was last reported at **907 passing automated tests**. Those tests and
their source code are not shipped with this standalone website.

## SEO, GEO and localization

English is served at `/`; Turkish, German, Spanish and Portuguese are available at `/tr/`, `/de/`, `/es/` and
`/pt/`. Localized pages include canonical and `hreflang` relationships, Open Graph metadata and localized product
content. Each game-language page publishes `VideoGame`, `SoftwareApplication` and `FAQPage` JSON-LD alongside six
visible FAQs; the game schemas also reference the feature graphic and gameplay screenshots.

The static output includes a localized `sitemap.xml`, crawler guidance in `robots.txt`, and both a concise
`llms.txt` and a fuller multilingual `llms-full.txt`. These discovery signals make product information easier for
search and answer systems to interpret; they do not guarantee ranking or recommendation placement.

## Site architecture and asset pipeline

Astro renders the pages to static HTML. The build is self-contained and reads only this repository's
`assets-src/{time-thief,slow-dodge,time-market}/` marketing artwork; it has no dependency on the upstream `apps/`
directories. Each game's `assets-src/` folder holds its Play Store icon and feature-graphic source. The image
optimization script produces 512×512 icon WebPs, 1024×500 feature-graphic WebPs and Open Graph PNGs under
`public/images/`; optimized, numbered, language-specific gameplay screenshots are published as WebPs under
`public/screenshots/<game>/<lang>/`.
Large raw screenshot drops in `gorseller/` are ignored by Git. Generated `public/images/` assets, the Astro cache and
build output are also ignored; source icons and feature graphics in `assets-src/` remain tracked.

Canonical URLs default to the project Pages origin,
`https://muhammedesatdemir.github.io/time-series/`. The origin and base path can be overridden with `SITE_ORIGIN`
and `BASE_PATH` when hosting elsewhere.

## Local development

Use Node.js **22.23.4 or newer** (the GitHub Actions workflow selects the current Node 22 release).

```sh
npm ci
npm run dev
```

Astro serves the project locally; open the URL printed in the terminal. To run the production checks and inspect
the generated static site:

```sh
npm run build
npm run preview
```

The build optimizes the local source artwork, runs `astro check`, generates the localized pages, then verifies
routes, metadata, structured data, image references and crawler files.

## GitHub Pages deployment

The workflow builds from the repository root and uploads `dist/` as a Pages artifact. Enable **Settings → Pages →
Build and deployment → GitHub Actions** in the standalone repository. Pushes to `main` and manual workflow
dispatches run the deployment; the game source repositories are not needed.

Before public launch, confirm the Google Play listings are reachable in the intended countries and review each
privacy notice against the applicable Play Console Data safety declarations, advertising configuration and local
legal requirements. The privacy text is an implementation-based draft, not legal advice.

# Capturing Quark screenshots

This guide describes how to capture consistent, up-to-date screenshots from a local Quark instance (`../quark`) and turn
them into web-ready `.webp` assets for `quark.autobutler.org`.

## Where screenshots live

| Folder                               | Used by                                              |
| ------------------------------------ | ---------------------------------------------------- |
| `public/assets/docs/`                | Documentation pages under `content/docs/`            |
| `public/assets/product/screenshots/` | Landing page showcase (`AppShowcase`, `FeatureGrid`) |

Keep all screenshot files self-hosted in `public/assets/`. Never hotlink remote images.

## Standard viewports and themes

Use fixed viewports so screenshots across the landing page and docs share one consistent aspect ratio and density:

| Target          | Viewport      | Scale | Theme         | Output size   |
| --------------- | ------------- | ----- | ------------- | ------------- |
| Docs pages      | `1600 × 1000` | `1×`  | Light         | `1600 × 1000` |
| Landing desktop | `1440 × 900`  | `2×`  | Light or dark | `1600 × 1000` |
| Landing mobile  | `430 × 932`   | `3×`  | Light or dark | `430 × 932`   |

Capture in Chromium with animations settled (wait ~2–3 seconds after navigation for Flutter web canvases, thumbnails,
and fonts to finish painting).

## Prepare clean demo data

Never capture real household data, personal email addresses, GUID filenames, or outdated branding. Start from a fresh,
isolated data directory and database:

1. Build and run Quark from `../quark` against a disposable database and `--data-dir`:

   ```bash
   cd ../quark
   make build
   QUARK_DATABASE_URL="postgres://quark:quark@127.0.0.1:5432/quark_demo?sslmode=disable" \
     ./build/quark serve --insecure --data-dir /tmp/quark-demo-data
   ```

2. Seed realistic, public-domain or synthetic sample content before taking screenshots:
   - **Photos**: run `../quark/scripts/generate-demo-photos.py` or import open-licensed photos into named albums (for
     example, a weekend trip or seasonal album) so the grid and album views look full.
   - **Files, Docs, Sheets, Slides**: add clean, readable files (a household budget spreadsheet with `=SUM(...)`
     formulas, a trip plan document, a short slide deck) with normal filenames.
   - **Books & Music**: add public-domain EPUBs/PDFs with covers and public-domain audio tracks with embedded album art.
   - **Calendar & Chat**: create a few household accounts and add shared events, messages, and a poll so multi-user
     features read clearly at a glance.
   - **Trash**: delete two or three disposable sample files so Trash shows real rows with paths and 30-day countdowns
     rather than an empty state.

## Capture and convert to `.webp`

You can capture screenshots manually with Chromium DevTools device emulation or automate them with a lightweight
`playwright-core` script running against `http://127.0.0.1:8080` (kept outside `package.json` so this repo's runtime
dependencies stay minimal).

Convert raw PNG captures to optimized `.webp` using `cwebp` or ImageMagick (`magick`):

```bash
# Docs screenshot (1600x1000, ~20-80 KB target)
cwebp -q 82 -resize 1600 0 raw-capture.png -o public/assets/docs/sheets-overview.webp

# Or with ImageMagick
magick raw-capture.png -resize 1600x1000^ -gravity center -extent 1600x1000 \
  -quality 82 public/assets/docs/sheets-overview.webp
```

Aim for roughly 20–80 KB per UI screenshot (photo-heavy grids may run slightly larger, around 100–150 KB).

## Naming and embedding conventions

- **Docs images**: use lowercase kebab-case under `public/assets/docs/` matching the guide name (for example,
  `sheets-overview.webp`, `trash-overview.webp`, `settings-overview.webp`).
- **Explicit dimensions**: always include `{width="..." height="..."}` on Markdown images in `content/docs/` so pages do
  not shift while loading:

  ```markdown
  ![Quark's Sheets editor showing a household budget with monthly columns and a SUM
  total.](/assets/docs/sheets-overview.webp){width="1600" height="1000"}
  ```

- **Alt text**: describe what the screenshot actually shows in plain language so screen-reader users get the same
  context as sighted readers.
- **Clean up stale files**: when replacing or retiring a screenshot, remove the old `.webp` file once nothing in
  `content/docs/` or `data/copy.ts` references it.

## Verify before opening a PR

Run the standard repository checks after adding or updating screenshots:

```bash
make fix
make generate
make test
make check
```

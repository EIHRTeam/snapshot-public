# Snapshot engineering handoff

The Gallery prototype is complete. Use commit `a978660` on `main` as the reference for layout and interaction. The next milestone is to let a visitor find a character, preview an image and download the original from OSS on a fully static deployment.

**Start with the catalog loader.** Replace the direct sample import in [the home page](src/app/page.tsx) with a loader that returns the existing `Character[]` shape. Use local test data for this first change and validate the proposed v1 format below with the publisher before implementing the OSS adapter. The first change is ready when the five images still appear in the same order, the interaction checks below pass and the site builds without OSS credentials.

## Product decisions

- Visitors browse, preview and download original files individually or in batches. Third-party sites must not be able to embed the hosted images. Keep copy-URL and embed actions out of the UI.
- Static export is the primary deployment target. The same gallery must also support Vercel SSR. Core browsing and downloads must work without a running Next.js server on the static host.
- English is the default language. Support Simplified Chinese throughout, including controls, accessible names and error messages. The footer is an intentional exception: keep its canonical English legal wording and Chinese registration details fixed across languages.
- The project owner reviews visual changes in Storybook. Build reusable components, share design tokens and give every component a story. Keep the existing Next.js, React, TypeScript, Tailwind CSS and Base UI stack. Get approval before using shadcn/ui in the gallery. TanStack is optional if a concrete need arises.

## Run the prototype

Use Node.js 26.13.0 or newer and the pnpm version pinned in [package.json](package.json) (12.30.1).

```sh
pnpm install --frozen-lockfile
pnpm dev
# Run in a second terminal
pnpm storybook
```

Open [Gallery](http://localhost:3000/) or [Storybook](http://localhost:6006/?path=/story/snapshot-gallery--browse). The homepage uses [five local PNGs](public/samples/chr_0003_endminf) for Endministrator (Female). The [multiple-character story](http://localhost:6006/?path=/story/snapshot-gallery--multiple-characters) uses [external preview data](src/components/gallery/remote-sample.ts) and needs network access. Neither source defines the production OSS format.

## Where to make changes

| Area               | Entry point                                                                                                                                                                  | Responsibility                                                                                                                               |
| ------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------- |
| Data               | [page.tsx](src/app/page.tsx) and [sample.ts](src/components/gallery/sample.ts)                                                                                               | Supply the ordered character list to the gallery.                                                                                            |
| Catalog            | [catalog.ts](src/components/gallery/catalog.ts) and [tests](src/components/gallery/catalog.test.ts)                                                                          | Types, bilingual copy, search, filtering, original image indices and selection rules.                                                        |
| Page state         | [Gallery.tsx](src/components/gallery/Gallery.tsx)                                                                                                                            | Language, filters, selected IDs, review mode, viewer and floating download bar. State lasts for the current page session.                    |
| Search and filters | [GalleryToolbar](src/components/gallery/GalleryToolbar.tsx) and [FilterSelect](src/components/gallery/FilterSelect.tsx)                                                      | Search by name, filter by version, and render Base UI menus.                                                                                 |
| Images             | [CharacterRow](src/components/gallery/CharacterRow.tsx), [CharacterTile](src/components/gallery/CharacterTile.tsx) and [ImageViewer](src/components/gallery/ImageViewer.tsx) | Render one strip per character, switch between preview and selection, and navigate the full image sequence.                                  |
| Downloads          | [downloads.ts](src/components/gallery/downloads.ts)                                                                                                                          | Fetch files one at a time, save blobs under their original filenames and retry failed requests.                                              |
| Site identity      | [TopBar](src/components/gallery/TopBar.tsx), [GalleryFooter](src/components/gallery/GalleryFooter.tsx) and [layout](src/app/layout.tsx)                                      | Team links, language switch, credits, licensing, registrations and SVG favicon. The footer deliberately does not follow the language switch. |
| Design system      | [gallery.css](src/components/gallery/gallery.css) and [viewer.css](src/components/gallery/viewer.css)                                                                        | Shared `--snap-*` tokens, responsive layout, focus styles, motion and reduced motion.                                                        |

## Behavior to preserve

Use these checks when changing the data source or splitting components. The [Storybook configuration](.storybook/main.ts) loads colocated `*.stories.tsx` files and serves `public/`.

1. **Search in either language.** In [Browse](http://localhost:6006/?path=/story/snapshot-gallery--browse), search for `管理员` while the UI is in English. Switch to Chinese and search for `Endministrator`. Case, spaces, hyphens and underscores do not affect matching. Clear the search and switch back to English.
2. **Keep the full image sequence.** Choose version **1.0** and open **Three-view sheet**. Verify that the viewer starts on the fourth of five images and can navigate to the other four. Check arrow keys, zoom, drag, fit by clicking the percentage, single download and Escape.
3. **Select the entire character.** Close the viewer with the filter still active and click **Select all**. The count must be **5**. In [Multiple Characters](http://localhost:6006/?path=/story/snapshot-gallery--multiple-characters), selecting or clearing one row must preserve other rows' selections.
4. **Switch modes on the first selection.** With the selection cleared, click a thumbnail's upper-right check. Clicking any tile, including its padded area, now toggles selection. Clearing the last item restores preview on click. See [Selection Mode](http://localhost:6006/?path=/story/snapshot-characterrow--selection-mode).
5. **Review and download.** Change filters after selecting files. Click the [selected count](http://localhost:6006/?path=/story/snapshot-gallery--selection-bar) to review all selected files across filters. Going back restores the filters. Download acts on the entire selection. Retry requests only failed files. The close button beside the count clears selection.
6. **Browse a detail page.** Select only the three-view sheet, review the selection and follow the name link. Check that all five images appear with none selected. Repeat the preview and select-all checks in [Gallery Detail](http://localhost:6006/?path=/story/snapshot-gallery-detail--desktop). Check that both **Back to gallery** and browser Back restore the original review, selection and scroll position. Test the category links and reload each detail page on the static host.

### Visual reference

- Keep the light page heading, larger Chinese title, underlined search and animated filters. On narrow screens the tools wrap and each character strip scrolls horizontally. Check desktop, 320 px mobile and landscape.
- Preserve image proportions and square corners on `#F4F3F1`. Small originals may have padding. Use bare square-ended checks without glow or scaling. Reserve the row check's space so the label stays still.
- The compact black selection bar fades in and out. It shows a check, the count, underlined **Download** text and a close icon. The black viewer has floating controls, no selection action, and transitions on open, close and image change. Respect reduced motion and visible keyboard focus.
- Keep the top wordmark at weight 400. Preserve the [footer](http://localhost:6006/?path=/story/snapshot-galleryfooter--default) as one fixed-language component, including the team line, 2027 copyright, separate content and source licenses, Chinese registration links and linked CC mark. Do not reintroduce localized legal copy or a language-dependent footer without a new product decision. The [README](README.md#legal) carries a 2026 notice. Confirm the intended dates before changing either.

## Proposed OSS catalog format (v1)

This is the recommended wire format for the catalog publisher. Treat it as a v1 proposal to validate with that publisher before implementing the OSS adapter. The gallery's `Character[]` remains the internal UI contract; loading a manifest and mapping it to that contract is a separate step.

```json
{
  "schemaVersion": 1,
  "releaseId": "2026-12-24.1",
  "generatedAt": "2026-12-24T00:00:00Z",
  "characters": [
    {
      "id": "chr_0003_endminf",
      "name": {
        "en": "Endministrator (Female)",
        "zh-Hans": "管理员（女）"
      },
      "version": "1.0",
      "images": [
        {
          "id": "chr_0003_endminf-front",
          "kind": "front",
          "thumbnail": {
            "url": "https://img.example.com/assets/chr_0003_endminf/chr_0003_endminf-front/rev-1/thumbnail.avif",
            "contentType": "image/avif",
            "bytes": 32000,
            "width": 360,
            "height": 360,
            "animated": false
          },
          "preview": {
            "url": "https://img.example.com/assets/chr_0003_endminf/chr_0003_endminf-front/rev-1/preview.webp",
            "contentType": "image/webp",
            "bytes": 150000,
            "width": 1024,
            "height": 1024
          },
          "original": {
            "url": "https://img.example.com/assets/chr_0003_endminf/chr_0003_endminf-front/rev-1/original.png",
            "filename": "管理员（女）-正面.png",
            "contentType": "image/png",
            "bytes": 3500000,
            "width": 2048,
            "height": 2048,
            "sha256": "0123456789abcdef0123456789abcdef0123456789abcdef0123456789abcdef"
          }
        }
      ]
    }
  ]
}
```

### Contract

- `schemaVersion` is the integer `1` for this contract. A reader must reject an unsupported major version rather than interpreting it optimistically. Optional fields may be added compatibly within v1; consumers ignore fields they do not know.
- `releaseId` is an opaque, URL-safe identifier for one immutable publication. `generatedAt` is an RFC 3339 UTC timestamp for diagnostics only, not for ordering or cache validation.
- Array order is canonical: `characters` is display order and each `images` array is the full viewer sequence. Do not add a second ordering field.
- Character and image `id` values are opaque ASCII identifiers that remain stable for the same logical item, are globally unique and are never reassigned to a different item. Selection uses image IDs, not URLs, file names or kinds. Multiple images of the same kind are valid when their IDs differ.
- `name` uses BCP 47 keys. V1 requires non-empty `en` and `zh-Hans` values; the loader maps `zh-Hans` to the gallery's internal `zh` locale.
- `kind` is a closed v1 enum: `front`, `side`, `back`, `three-view-sheet`, `showcase`, `portrait`, `artwork`, `avatar`. The adapter maps `back` to `backView` and `three-view-sheet` to `sheet`. An unknown kind or missing localized name fails validation instead of silently hiding content.
- `version` is a non-empty display label owned by the character, as in the current UI. It is not parsed as semver and is not a cache key. Asset changes are represented by an immutable, revisioned URL and a new catalog release.
- Every image has separate `thumbnail`, `preview` and `original` media objects. Tiles load only `thumbnail`; the viewer uses `preview`; downloads use `original`. Each requires an absolute HTTPS `url`, an image `contentType` and positive integer `bytes`. Positive `width` and `height` are recommended. A lowercase 64-character `sha256` is recommended for originals and may be omitted for smaller derivatives.
- V1 thumbnails use `image/avif` and require a boolean `animated`. The client must check the browser/engine thresholds before creating the thumbnail `<img>` so unsupported browsers make no request and can still open the viewer. Unknown or older engines fail closed for thumbnails only; the viewer and original download path must not inherit that gate.
- `original.filename` is the saved basename, not the OSS object key. It must be non-empty and contain no path separator or control character; Unicode, spaces and parentheses are valid. Publishers should avoid duplicate names within a release, and the download layer must still handle collisions caused by arbitrary cross-character selections.
- URLs must not contain credentials, private bucket endpoints or short-lived signatures in an immutable static manifest. Prefer a custom CDN domain and immutable, revisioned object paths. If access policy requires expiring tokens, design a token service or edge integration before using this format; a static build cannot rotate secrets.

### Publication and caching

Use immutable release objects and keep a small mutable pointer separate:

```text
catalog/v1/releases/<releaseId>/manifest.json
catalog/v1/latest.json
assets/<characterId>/<imageId>/<contentRevision>/<derivedName>
```

Upload every asset before publishing the manifest, and update `latest.json` last. `latest.json` should contain only `schemaVersion` and the selected `releaseId`, not a second copy of the catalog. Never overwrite an existing release. Builds resolve `latest.json` once, pin the resulting `releaseId` or manifest digest in build metadata, and fetch that immutable manifest. A deployed static page must not read the mutable pointer at runtime. Cache immutable release files and revisioned assets for a long time; give `latest.json` a short TTL or revalidate it explicitly. Keep old releases for at least the maximum page and CDN cache lifetime.

Use ASCII object keys independent of the download filename. Set object `Content-Type` to match the manifest and serve previews and originals with appropriate cache headers. Separate preview and original objects allow compact derivatives, browser caching and download headers to evolve independently.

V1 intentionally keeps the catalog in one manifest because the gallery already loads and filters all characters together. If catalog growth makes that file a build or page-size problem, introduce a versioned index with per-character shards rather than fetching a mutable endpoint. Absolute asset URLs deliberately decouple OSS layout from the UI; publish environment-specific releases or verified origins for staging and production.

### Delivery constraints

CORS controls whether browser JavaScript may read downloaded bytes; it does not stop another page from displaying an image with `<img>`. Restrict embedding at the OSS/CDN delivery layer using the available origin or signed-access policy. A Referer allowlist can be part of that policy but is not sufficient on its own. Configure browser `fetch` for the exact production and preview site origins, and test preview, single download, retry and batch download from the real static origin.

Sequential browser downloads remain the fallback for arbitrary selections. Publishers may add an optional, explicitly versioned archive descriptor for a whole character or release if batch reliability requires it; do not add fields whose URL or filename semantics are still undecided.

### Remaining decisions for the publisher

- Who owns publication, and is catalog freshness tied to site rebuilds? Runtime updates would require a separately cached loader and a different update SLA.
- Which OSS/CDN product and custom origin will enforce access control, and how will preview deployments be allowlisted?
- Will the publisher generate the recommended preview derivatives and content hashes, and is a prebuilt archive needed for predictable batch downloads?

## Production work in suggested order

### 1. Define the catalog boundary

Add one page-facing loader that returns the existing `Character[]` shape and make [page.tsx](src/app/page.tsx) depend on it instead of importing the sample directly. Keep source retrieval server-only and keep manifest validation and mapping pure so tests and Storybook can use local fixtures. An async `loadCatalog()` boundary lets build-time file access or a future cached fetch replace the fixture without changing page code. The first implementation should still return the local five-image character and must not require OSS credentials.

Validate the manifest before mapping it: reject duplicate character or image IDs, missing required fields, empty names, unknown kinds, empty character image lists and unsafe filenames. Preserve array order, allow repeated kinds with distinct IDs, and map the public locale and kind names to the UI types. Test Chinese characters, spaces and parentheses in filenames without using them as object paths.

The current internal `Asset` stores one `url` for both preview and download. Do not implement the v1 OSS adapter through a lossy mapping that discards a media object. Before that adapter lands, extend the internal asset model to carry `thumbnail`, `preview` and `original` separately: tiles read the thumbnail URL and animation flag, the viewer reads the preview URL, and downloads use the original URL and filename. The initial local-fixture loader may keep the current internal shape so the boundary can land as a small, independently verified change.

Read the immutable manifest selected at build time using the publication rules above. This keeps the first page static and requires a rebuild for catalog updates. If updates must appear independently of deployment, evaluate a runtime catalog refresh separately; do not put a mutable `latest.json` fetch in the static page.

### 2. Verify OSS delivery from the static site

The current download path uses browser `fetch` and blobs. A visible image alone does not prove that the browser can read its bytes. Confirm the permitted site origins, OSS/CDN access policy and URL lifetime. CORS controls browser reads. Enforce the embedding restriction separately at the delivery layer. Keep credentials out of browser code, the manifest and `out/`.

- Verify preview and original downloads from the actual static site origin. Confirm an unrelated origin cannot embed the same image. Check an unavailable file, retry and a page opened long after deployment if links expire.
- Confirm whether sequential downloads meet the batch requirement. Browsers may prompt for multiple downloads. The current success message indicates requests were issued. It cannot confirm files were saved. Archive delivery is an open choice.
- Move temporary fixtures out of the production public directory when switching sources. Removing the import alone still leaves 27.4 MiB of sample PNGs in `out/`. Keep Storybook and tests reproducible after the move.

### 3. Verify both deployment modes

[next.config.ts](next.config.ts) currently hardcodes `output: "export"` and disables built-in image optimization. There is no SSR build switch yet. Keep static export as the default and add an explicit server build path for Vercel. Share the catalog mapping, components and interactions. Verify request-time rendering on the server path separately from the static build.

Run the same search, preview, selection, download and failure checks against the served `out/` directory and a Vercel SSR preview. Confirm production assets come from OSS and that neither deployment depends on the sample CDN.

## Verification baseline

At `a978660`, type checking, lint, formatting, all five catalog tests, static export and the Storybook build passed locally. After the intentional footer simplification, the footer has one canonical story instead of separate language stories; type checking, lint, formatting, all five tests and static export pass on the current worktree. The Storybook build and browser interaction checks should be rerun after the footer change. The OSS and SSR checks above remain open.

```sh
pnpm typecheck
pnpm lint
pnpm exec oxfmt --check
pnpm exec vitest run
pnpm build
pnpm build-storybook
pnpm preview
```

The [CI workflow](.github/workflows/ci.yml) covers type checking, lint, formatting, static build and Vitest. Run the Storybook build separately and exercise the interaction stories in a browser. Building Storybook alone does not execute those checks. [Earlier design QA](design-qa.md) records filter and footer checks, but its screenshots use machine-local paths.

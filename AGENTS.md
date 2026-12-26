# Repository Guidelines

## Project Structure

Snapshot is a static Next.js gallery for previewing and downloading character images.

- `src/app/page.tsx` passes sample data to the gallery. The layout and global styles live alongside it.
- `src/components/gallery/` contains the gallery components, styles, stories, and tests. Edit `Gallery.tsx` for page state, `catalog.ts` for bilingual copy, filtering, and selection, and `downloads.ts` for file transfers.
- `src/components/ui/` holds shared UI primitives. `src/lib/utils.ts` exports the `cn` class name helper.
- `public/` contains site assets. The local gallery uses five images from `public/samples/chr_0003_endminf/`.

## Build, Test, and Development Commands

Use Node.js 26.13.0 or newer and the pinned pnpm 12.30.1. Run `pnpm install --frozen-lockfile` from the repository root.

- `pnpm dev` starts the app on port 3000.
- `pnpm storybook` starts Storybook on port 6006. `pnpm build-storybook` writes to `storybook-static/`.
- `pnpm typecheck` generates route types and checks TypeScript. `pnpm lint` runs Oxlint.
- `pnpm fmt` formats files with Oxfmt. Use `pnpm exec oxfmt --check` to check formatting without rewriting files.
- `pnpm build` exports the site to `out/`. Run `pnpm preview` afterward to verify browsing and downloads without a Next.js server.

## Coding Style and Naming

Use TypeScript, two-space indentation, double quotes, semicolons, and trailing commas. Oxfmt targets 80 columns. Use PascalCase for gallery components (`CharacterRow.tsx`) and lowercase names for supporting modules (`remote-sample.ts`). The `@/` alias resolves to `src/`.

Reuse `--snap-*` CSS variables. Provide English and Simplified Chinese labels, accessible names, and error messages.

## Testing Guidelines

Run `pnpm test` for interactive Vitest sessions or `pnpm exec vitest run` for a single pass. Place `*.test.ts` files beside the code they cover, following `catalog.test.ts`. CI sets no coverage threshold.

Give each component a colocated `*.stories.tsx` story. For gallery changes, choose version **1.0** and open **Three-view sheet**. Verify the viewer opens on image four of five and **Select all** selects all five. Repeat on the detail page and verify that returning restores the list's selection and position.

## Commits and Pull Requests

Recent commits use short, lowercase subjects with prefixes such as `feat:` and `chore:`. For example, `feat: add character search`.

Describe the change, link related issues, and list checks run. For visual changes, include the relevant Storybook story and desktop and mobile screenshots.

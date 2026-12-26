# Snapshot

General assets preview and distribution site for the SKLAND _Arknights: Endfield_ Wiki Editional Team. Built with TypeScript, React, and Next.js.

## Requirements

- **Node.js** >= 26.13.0
- **Corepack** enabled or **pnpm** >= 12.23.0

## Scripts

| Command                | Description                                                        |
| ---------------------- | ------------------------------------------------------------------ |
| `pnpm dev`             | Start the Next.js dev server (Turbopack)                           |
| `pnpm build`           | Build the static site into `out/`                                  |
| `pnpm preview`         | Serve the static export from `out/`                                |
| `pnpm storybook`       | Start Storybook on port 6006                                       |
| `pnpm build-storybook` | Build Storybook into `storybook-static/`                           |
| `pnpm lint`            | Run Oxlint                                                         |
| `pnpm fmt`             | Run Oxfmt                                                          |
| `pnpm test`            | Run Vitest                                                         |
| `pnpm typecheck`       | Generate Next.js route types and run TypeScript type-checking only |
| `pnpm licenses:update` | Regenerate the third-party notices and bundled license texts       |

## Telemetry

Use the pinned pnpm version for installs and scripts. [The workspace settings](pnpm-workspace.yaml) exclude `@ibm/telemetry-js` and block both Carbon telemetry hooks. [The pnpm hook](.pnpmfile.mjs) sets the IBM, Next.js, Storybook and OpenTelemetry opt-outs before dependency scripts and project commands start, locally and in CI. It also sets `DO_NOT_TRACK=1` for tools that honor it.

## Project Structure

```text
.
├── .storybook/          # Storybook configuration
├── public/              # Static files served from the site root
├── scripts/             # Repository maintenance scripts
├── src/
│   ├── app/             # App Router: layout, pages and global styles
│   ├── components/ui/   # Shared UI primitives built with Base UI
│   ├── data/            # Generated third-party license inventory
│   └── lib/utils.ts     # Shared utilities (cn helper)
├── next.config.ts       # Next.js config: static export and React Compiler
├── postcss.config.mjs   # Tailwind CSS PostCSS setup
├── vitest.config.ts     # Vitest configuration
├── .oxlintrc.json       # Oxlint rules
└── tsconfig.json        # TypeScript config
```

## Legal

Copyright © 2026 Endfield Industries Human Resource Team.  
Some Rights Reserved.

Unless otherwise noted, images, videos, text and other site content are licensed under [Creative Commons Attribution-NonCommercial 3.0 China Mainland](https://creativecommons.org/licenses/by-nc/3.0/cn/legalcode.zh-hans).

The interface design, including layout, typography and colors, is licensed under [Creative Commons Attribution-NonCommercial-ShareAlike 3.0 China Mainland](https://creativecommons.org/licenses/by-nc-sa/3.0/cn/legalcode.zh-hans).

The website’s source code is licensed under the [Apache License, Version 2.0](LICENSE).

The Endfield Industries Human Resource Team (EIHRTeam) is a organisation formed by players; it has no financial ties or affiliation with Shanghai Hypergryph Network Technology Co., Ltd. or its associated entities (Hypergryph); it is not endorsed by Hypergryph, and its actions do not represent the views of Hypergryph.

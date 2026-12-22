# frontend-template-react

React frontend application repository template for EIHRTeam internal projects.

> [!IMPORTANT]
> Disable [codeql.yml](.github/workflows/codeql.yml) in private repositories.

## TLDR

- **[React](https://react.dev/) 19** with **[React Compiler](https://react.dev/learn/react-compiler)**
- **[React Router](https://reactrouter.com/)** 8
- **[TypeScript](https://www.typescriptlang.org/)** 7
- **[Vite](https://vite.dev/)** 8
- **[Oxlint](https://oxc.rs/)** & **[Oxfmt](https://oxc.rs/)**
- **[pnpm](https://pnpm.io/)** 12.23.0
- **[Vitest](https://vitest.dev/)** 5

## Requirements

- **Node.js** >= 26.13.0
- **Corepack** enabled or **pnpm** >= 12.23.0

## Scripts

| Command          | Description                                       |
| ---------------- | ------------------------------------------------- |
| `pnpm dev`       | Start the Vite dev server                         |
| `pnpm build`     | Type-check with `tsc -b` and build for production |
| `pnpm preview`   | Preview the production build locally              |
| `pnpm lint`      | Run Oxlint                                        |
| `pnpm fmt`       | Run Oxfmt                                         |
| `pnpm test`      | Run Vitest                                        |
| `pnpm typecheck` | Run TypeScript type-checking only                 |

## Project Structure

```text
.
├── public/              # Static files served from the site root
│   ├── favicon.svg
│   └── icons.svg
├── src/
│   ├── assets/          # Images and other assets imported by components
│   ├── App.tsx          # Root component
│   ├── App.css
│   ├── index.css        # Global styles
│   └── main.tsx         # Application entry point
├── index.html
├── vite.config.ts       # Vite configuration, React Compiler setup
├── .oxlintrc.json       # Oxlint rules
├── tsconfig.json        # Project references
├── tsconfig.app.json    # TypeScript config for application code
└── tsconfig.node.json   # TypeScript config for tooling files
```

## Legal

Copyright © 2026 Endfield Industries Human Resource Team.  
Licensed under [Apache License, Version 2.0](LICENSE).

The Endfield Industries Human Resource Team (EIHRTeam) is a organisation formed by players; it has no financial ties or affiliation with Shanghai Hypergryph Network Technology Co., Ltd. or its associated entities (Hypergryph); it is not endorsed by Hypergryph, and its actions do not represent the views of Hypergryph.

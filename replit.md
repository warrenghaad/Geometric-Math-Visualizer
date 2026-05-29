# Workspace

## Overview

pnpm workspace monorepo using TypeScript. Each package manages its own dependencies.

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **API framework**: Express 5
- **Database**: PostgreSQL + Drizzle ORM
- **Validation**: Zod (`zod/v4`), `drizzle-zod`
- **API codegen**: Orval (from OpenAPI spec)
- **Build**: esbuild (CJS bundle)

## Sacred Geometry App

Frontend-only React + Vite app at `artifacts/sacred-geometry/` that visualizes mathematical formulas and number theory through geometric patterns from four cultural traditions:

- **Greek (Hellenic Proportions)**: Golden Spiral (Fibonacci / phi), Platonic solids
- **Islamic Tessellations**: Seed of Life, overlapping circle patterns
- **Persian Girih**: Star polygon {n/k} patterns
- **Mesopotamian Roots**: YBC 7289 tablet sqrt(2) approximation in base-60

Key libraries: KaTeX (math formula rendering), Framer Motion (animations), wouter (routing), Tailwind CSS v4, @anthropic-ai/sdk (image analysis), three + @react-three/fiber + @react-three/drei (3D face builder).
Each pattern page has interactive SVG visualization + KaTeX formula + parameter sliders.
The app is designed to expand to cover contemporary mathematics and global traditions over time.

### Interactive Studio Pages
- **GEA Construction Grammar Calculator** (`/gea-calculator`): Port of user's GEA system — select Primitive + Operation + Duration + Vector to compute output geometry, physics meaning, functionality, emanation profile, force vectors, simple machine matches, and cognitive complexity. Includes Combinations (GEMs) tab.
- **Shape Playground** (`/playground`): Interactive SVG canvas for adding, positioning, resizing, rotating, and styling geometric primitives (circles, polygons, lines, arcs, stars). Includes toolbar, properties panel, layer list, and color picker.
- **Mandala Creator** (`/mandala`): Sector-based radial symmetry tool. Users place shapes (circles, polygons, stars) in one sector and the app replicates them across all symmetry folds (3-24) with optional mirroring. Controls for layer count (1-6), rotation offset per layer (0-45°). Per-shape controls for distance, position in sector, size, rotation, sides, color, and fill. Four tradition-inspired color palettes (Islamic, Persian, Hellenic, Mesopotamian).
- **Cultural Motifs** (`/motifs`): Template library with parameterized motif generators — Islamic star-and-cross, Persian girih strapwork, Greek meander/key, Mesopotamian rosette. Each has sliders for repetitions, scale, line weight, and five color schemes.
- **Geometric Throughline** (`/throughline`): Visualize how the same geometric primitive (Point, Line, Triangle, Circle, Square, Spiral, Arch) evolves across 7 civilizations (Nature, Mesopotamia, Egypt, Greece, Islamic, Gothic, Modern). Each civilization node shows an SVG preview of the permutation, KaTeX math formulas, scientific truths, and inventions enabled. Includes Dimensional Expansion tab (2D→3D transformations) and Transformations tab (rotate, translate, reflect, scale with formulas). Right sidebar shows Timeless/Ubiquitous/Evolving properties.
- **Face Studio** (`/face-studio`): 3D parametric face builder using geometric primitives (spheres, cones, cylinders, ellipsoids). Dual view: interactive 3D scene (React Three Fiber with OrbitControls) and 2D orthographic SVG blueprint with golden-ratio construction guides. Collapsible panels for Proportions (13 sliders), Expressions (6 sliders), and Style (Cubist/Minimal/Organic/Crystalline + angularity/opacity/wireframe). Four presets (Default, Broad, Narrow, Elongated). Export blueprint as SVG/PNG.
- **Decomposition Studio** (`/decompose`): Upload any geometric image (mandala, tessellation, portrait, pattern) OR arrive with an `?image=<url>` query param (from the Image Library) and AI decomposes it into its structural skeleton. Step-by-step visual walkthrough: Overview (symmetry type, boundary), Concentric Zones (SVG ring diagram), Repeat Unit (wedge diagram with spoke visualization), Primitive Shapes (categorized by zone), Construction Order (numbered build sequence), and Drawing Instructions (hand-drawing steps). Uses Anthropic Claude via `POST /api/decompose-image`, which accepts either `{image, mediaType}` (base64) or `{imageUrl}` (server fetches the remote image to avoid CORS).
- **Image Library** (`/library`): A lightweight DAM that bridges the separate research/ingestion project (Chronos — Mesopotamian artifact archive). Imports a JSON export (e.g. the research app's `GET /api/saved-images` response) via drag-drop or file picker, normalizes flexible record shapes (saved_images, media_assets, or generic arrays with a `url` field), and persists the library to `localStorage`. Each image card can be sent into the Decomposition Studio (navigates to `/decompose?image=<url>`). Search by title/source/author, remove individual items, or clear all. This is the consuming half of the two-project merge; the research project exports JSON, this app ingests it.
- **Image Analysis** (`/image-analysis`): Upload geometric images for AI vision analysis (powered by Anthropic Claude via Replit AI Integrations). Identifies symmetry groups, GEA primitives, tessellation types, ratios, and formulas displayed with KaTeX.

### GEA Engine
- `src/lib/gea-engine.ts`: All primitives (7), operations (9), durations (5), vector dims (6), computation logic, known GEA→GEM combinations (9).
- `src/lib/gea-svg.ts`: SVG preview generators for each primitive+operation result geometry.
- `src/lib/export-utils.ts`: SVG and PNG download utilities.
- `src/lib/throughline-data.ts`: Complete throughline dataset — 7 shapes × 7 civilizations with permutations, math (LaTeX), scientific truths, inventions, dimensional expansions, and transformations.
- `src/lib/throughline-svg.ts`: SVG generators for each shape×civilization combination (~49) plus dimensional expansion previews.
- `src/lib/face-geometry.ts`: Parametric face geometry engine — FaceParams (proportions, expressions, style), buildFaceGeometry() producing FacePrimitive array, PRESETS, applyPreset().
- `src/components/HeadScene.tsx`: React Three Fiber 3D face renderer with declarative geometry, OrbitControls, grid floor, WebGL error boundary.
- `src/components/HeadBlueprint.tsx`: 2D SVG orthographic blueprint of the face with golden ratio guides and export buttons.

All creative tool pages share:
- `NavBar` component (`src/components/NavBar.tsx`) — fixed top navigation bar
- `ExportButton` component (`src/components/ExportButton.tsx`) — SVG and PNG download
- Consistent dark/gold aesthetic with glass-panel sidebar layout

The Home page (`/`) includes a "Creative Studio" section linking to all tools.

## Structure

```text
artifacts-monorepo/
├── artifacts/              # Deployable applications
│   ├── sacred-geometry/    # Sacred Geometry visualization app (React + Vite)
│   └── api-server/         # Express API server
├── lib/                    # Shared libraries
│   ├── api-spec/           # OpenAPI spec + Orval codegen config
│   ├── api-client-react/   # Generated React Query hooks
│   ├── api-zod/            # Generated Zod schemas from OpenAPI
│   └── db/                 # Drizzle ORM schema + DB connection
├── scripts/                # Utility scripts (single workspace package)
│   └── src/                # Individual .ts scripts, run via `pnpm --filter @workspace/scripts run <script>`
├── pnpm-workspace.yaml     # pnpm workspace (artifacts/*, lib/*, lib/integrations/*, scripts)
├── tsconfig.base.json      # Shared TS options (composite, bundler resolution, es2022)
├── tsconfig.json           # Root TS project references
└── package.json            # Root package with hoisted devDeps
```

## TypeScript & Composite Projects

Every package extends `tsconfig.base.json` which sets `composite: true`. The root `tsconfig.json` lists all packages as project references. This means:

- **Always typecheck from the root** — run `pnpm run typecheck` (which runs `tsc --build --emitDeclarationOnly`). This builds the full dependency graph so that cross-package imports resolve correctly. Running `tsc` inside a single package will fail if its dependencies haven't been built yet.
- **`emitDeclarationOnly`** — we only emit `.d.ts` files during typecheck; actual JS bundling is handled by esbuild/tsx/vite...etc, not `tsc`.
- **Project references** — when package A depends on package B, A's `tsconfig.json` must list B in its `references` array. `tsc --build` uses this to determine build order and skip up-to-date packages.

## Root Scripts

- `pnpm run build` — runs `typecheck` first, then recursively runs `build` in all packages that define it
- `pnpm run typecheck` — runs `tsc --build --emitDeclarationOnly` using project references

## Packages

### `artifacts/api-server` (`@workspace/api-server`)

Express 5 API server. Routes live in `src/routes/` and use `@workspace/api-zod` for request and response validation and `@workspace/db` for persistence.

- Entry: `src/index.ts` — reads `PORT`, starts Express
- App setup: `src/app.ts` — mounts CORS, JSON/urlencoded parsing, routes at `/api`
- Routes: `src/routes/index.ts` mounts sub-routers; `src/routes/health.ts` exposes `GET /health`; `src/routes/analyze-geometry.ts` exposes `POST /api/analyze-geometry` for AI image analysis (uses Anthropic Claude vision via Replit AI Integrations)
- Depends on: `@workspace/db`, `@workspace/api-zod`
- `pnpm --filter @workspace/api-server run dev` — run the dev server
- `pnpm --filter @workspace/api-server run build` — production esbuild bundle (`dist/index.cjs`)
- Build bundles an allowlist of deps (express, cors, pg, drizzle-orm, zod, etc.) and externalizes the rest

### `lib/db` (`@workspace/db`)

Database layer using Drizzle ORM with PostgreSQL. Exports a Drizzle client instance and schema models.

- `src/index.ts` — creates a `Pool` + Drizzle instance, exports schema
- `src/schema/index.ts` — barrel re-export of all models
- `src/schema/<modelname>.ts` — table definitions with `drizzle-zod` insert schemas (no models definitions exist right now)
- `drizzle.config.ts` — Drizzle Kit config (requires `DATABASE_URL`, automatically provided by Replit)
- Exports: `.` (pool, db, schema), `./schema` (schema only)

Production migrations are handled by Replit when publishing. In development, we just use `pnpm --filter @workspace/db run push`, and we fallback to `pnpm --filter @workspace/db run push-force`.

### `lib/api-spec` (`@workspace/api-spec`)

Owns the OpenAPI 3.1 spec (`openapi.yaml`) and the Orval config (`orval.config.ts`). Running codegen produces output into two sibling packages:

1. `lib/api-client-react/src/generated/` — React Query hooks + fetch client
2. `lib/api-zod/src/generated/` — Zod schemas

Run codegen: `pnpm --filter @workspace/api-spec run codegen`

### `lib/api-zod` (`@workspace/api-zod`)

Generated Zod schemas from the OpenAPI spec (e.g. `HealthCheckResponse`). Used by `api-server` for response validation.

### `lib/api-client-react` (`@workspace/api-client-react`)

Generated React Query hooks and fetch client from the OpenAPI spec (e.g. `useHealthCheck`, `healthCheck`).

### `scripts` (`@workspace/scripts`)

Utility scripts package. Each script is a `.ts` file in `src/` with a corresponding npm script in `package.json`. Run scripts via `pnpm --filter @workspace/scripts run <script>`. Scripts can import any workspace package (e.g., `@workspace/db`) by adding it as a dependency in `scripts/package.json`.

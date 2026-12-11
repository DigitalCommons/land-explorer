# Biome: formatting and linting

[Biome](https://biomejs.dev/) formats and lints the whole monorepo (front-end,
back-end and property-boundaries-service). It replaced Prettier in December 2026.

There is one config file for the whole repo: [`biome.json`](../biome.json) at
the root. The Biome version is pinned in the root `package.json` and installed
by `npm install`.

## Editor setup (VS Code)

1. Install the **Biome** extension (`biomejs.biome`). VS Code suggests it when
   you open the repo.
2. That's it. The committed `.vscode/settings.json` files make Biome the
   default formatter and format on save.

The extension shows problems only for files you have open. To see every
problem in the repo, run `npm run biome-check` (see below).

## Commands

Run these from the repo root:

| Command                   | What it does                                                    |
| ------------------------- | --------------------------------------------------------------- |
| `npm run biome-check`     | Check formatting, lint rules and import order. Changes nothing. |
| `npm run biome-check:fix` | Apply formatting, import sorting and **safe** lint fixes.       |

Useful flags when running Biome directly (`npx biome …`):

```bash
# Only show errors (hide warnings and infos)
npx biome lint --diagnostic-level=error .

# Check a single rule, or a whole group
npx biome lint --only=suspicious/noDoubleEquals .
npx biome lint --only=a11y apps/front-end

# Fix just one rule (good for reviewing one kind of change at a time)
npx biome lint --only=style/useTemplate --write .

# Show every diagnostic, not just the first 20
npx biome lint --max-diagnostics=none .
```

### Auto-fixes: always type-check afterwards

Biome's "safe" fixes don't change runtime behaviour, but Biome doesn't run
TypeScript, so a fix can still break the type check. After `biome-check:fix`
(or any `--write`), run the type-checks and tests before committing.

```bash
npm run build -w apps/back-end
npm run typecheck -w apps/front-end
npm run build -w apps/property-boundaries-service
npm test
```

Never use `--unsafe` across the whole repo without reviewing the diff. Unsafe
fixes may change behaviour.

## CI

The `biome` job in [`.github/workflows/ci.yml`](../.github/workflows/ci.yml)
runs `biome ci` on the whole repo. It fails on any **error** (warnings and
infos don't fail it). It runs separately from the build/test jobs.

`setup-biome` reads the Biome version from `package-lock.json`, so CI always
uses the same version as local development.

## How the config is set up

- **Base rules:** the `recommended` preset.
- **Formatting:** tabs, double quotes (Biome defaults otherwise). Biome also
  formats JSON, CSS/SCSS, Markdown (including these docs) and YAML (always
  2-space indents, since YAML doesn't allow tabs), so CI fails on unformatted
  `.md` and `.yml` files too.
- **Ignored files:** anything in `.gitignore` (build output in `lib/`, `dist/`,
  `build/`, etc.). Biome also never touches lockfiles such as
  `package-lock.json`.
- **Tailwind:** `css.parser.tailwindDirectives` is on, so Biome can parse
  `@apply`, `@theme`, `@custom-variant` etc. in `tailwind.css`.
- **`"use strict"` in back-end CommonJS files:** Biome assumes `.js` files are
  ES modules and would delete `"use strict"` as redundant. The back-end's
  `config/`, `migrations/` and `seeders/` are CommonJS, where the directive
  matters (it makes mistakes like assigning to an undeclared variable throw).
  An override turns off `noRedundantUseStrict` for those folders.
- **Import sorting:** the `organizeImports` assist is on. Side-effect imports
  (e.g. `import "./instrument"` in the back-end, which must load first) are
  never moved.

## Tech debt: rules temporarily set to "warn"

When Biome was introduced, the codebase had about 580 errors. Rather than fix
them all at once, every rule with existing violations was set to `"warn"` in
`biome.json`. CI passes, the problems stay visible as warnings, and **any
other** recommended rule still fails CI for new code.

The aim is to pay these down over time and set each rule back to `"error"`.
Remove a rule from the `"warn"` list once its count reaches zero.

Check a current count with
`npx biome lint --only=<group>/<rule> .`

## git blame and the formatting commits

Introducing Biome reformatted most files. [`.git-blame-ignore-revs`](../.git-blame-ignore-revs)
lists those bulk commits so blame shows who really wrote each line. GitHub uses
it automatically; to use it locally, run once:

```bash
git config blame.ignoreRevsFile .git-blame-ignore-revs
```

Add any future repo-wide, purely mechanical commit (reformatting, bulk
auto-fixes) to that file, using its full hash.

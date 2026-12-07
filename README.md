# Alphabet Origins

### Check out the final product: https://pjfrontend.github.io/alphabet-origins/

Follow 22 letters from **Egyptian hieroglyph → Phoenician → Greek → Latin**.
This project is a pared-down, visual version of the Wikipedia page on the
[Phoenician alphabet](https://en.wikipedia.org/wiki/Phoenician_alphabet).

## Getting started

You need Node 20.19+ (22 recommended, see `.nvmrc`) and [pnpm](https://pnpm.io) 10+.

```bash
corepack enable        # or: npm i -g pnpm
pnpm install
pnpm dev               # http://localhost:5173
```

| Command            | What it does                                              |
| ------------------ | --------------------------------------------------------- |
| `pnpm dev`         | Vite dev server with hot reload                           |
| `pnpm build`       | Type-check, then build to `docs/`                         |
| `pnpm preview`     | Serve the production build locally                        |
| `pnpm test`        | Run the Vitest suite once (`pnpm test:watch` to watch)    |
| `pnpm typecheck`   | `tsc --noEmit`                                            |
| `pnpm deploy:pages`| Build and push `docs/` to the `gh-pages` branch           |

> Use `pnpm deploy:pages` rather than naming a script `deploy`: `pnpm deploy`
> is a built-in pnpm command and would not run your script.

## Where things live

```
src/
  content.ts          every word on the site: hero, field notes, captions, dates
  data/               phoenician.json (the 22 letters) + latin_id.json (a-z -> letter)
  store/              Redux store (selected letter + the text typed on the Write page)
  lib/transliterate.ts  pure text -> letters logic (unit tested)
  components/         Hero, FieldNotes, SiteHeader, LetterGrid (HieroglyphicsHeader),
                      EtymologyCard, LogogramBox, ScriptLine, Divider
  containers/         pages: App (routes), EtymologyPage (home), WriteHieroglyphics
  assets/fonts*       bundled Noto Sans Egyptian Hieroglyphs + Noto Sans Phoenician (OFL)
```

To change the voice of the site, edit `src/content.ts`. To change a letter's
meaning, name, sound or note, edit `src/data/phoenician.json`.

## Deploying

`vite.config.ts` uses `base: './'` and the app uses a `HashRouter`, so the build
works from any sub-path with no extra config. Output goes to `docs/` (same as
before), so either "serve from `/docs`" or `pnpm deploy:pages` will work.

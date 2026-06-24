# starlight-links-validator 0.24.1 — `.mdx` link false positive

Minimal repro for a regression in `starlight-links-validator@0.24.1`: internal links
to `.mdx` pages are reported as invalid, while links to `.md` pages validate fine.
Same Astro version, same content, only the validator version differs.

## Layout

- `src/content/docs/index.md` links to both `/mdx-page/` (an `.mdx` page) and `/md-page/` (an `.md` page).
- `src/content/docs/mdx-page.mdx` is a plain `.mdx` page (no component imports).
- `src/content/docs/md-page.md` is a plain `.md` page.

## Run

```sh
npm install
npm run build
```

### `starlight-links-validator@0.24.1` (as pinned in package.json) — FAILS

```
[ERROR] [starlight-links-validator] Links validation failed.
5 | /mdx-page/
  ·         ╰── invalid link
· Found 1 invalid link in 1 file. ·
```

Both `/mdx-page/index.html` and `/md-page/index.html` are generated; only the link to
the `.mdx` page is flagged.

### `starlight-links-validator@0.24.0` — PASSES

```sh
npm install starlight-links-validator@0.24.0
npm run build
# · All internal links are valid. ·
```

## Versions

- `astro` 6.4.8 (also reproduced on 6.4.7)
- `@astrojs/starlight` 0.39.3
- `@astrojs/mdx` 5.0.6
- `starlight-links-validator` 0.24.1 (fails) / 0.24.0 (works)

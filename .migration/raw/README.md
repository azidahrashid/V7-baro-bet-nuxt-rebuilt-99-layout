# Runtime extraction output

This directory is intentionally ignored by Git for large/sensitive runtime capture files.

Run:

```bash
npm run extract
npm run clean-css
node scripts/convert-to-nuxt.mjs .migration/raw/runtime-dom.html
```

Expected generated files:

- `runtime-dom.html`
- `runtime-css.raw.css`
- `body-text.txt`
- `snapshot.json`
- `screenshot.png`
- `initial-documents.json`

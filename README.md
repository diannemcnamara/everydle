# Everydle 100

A fork of [Everydle](https://github.com/jakeo-dev/everydle), MIT licensed. Solve 100 simultaneous boards per round using all 14,855 unique words in the original guess bank. The campaign has 148 rounds of 100 and a final round of 55. Complete each round to unlock the next. The shuffled bank, round and guesses are stored in the browser. Guesses reset each round. The original cumulative green-letter rule and unlimited guesses are preserved. Rare words may appear.

## Local development

Use Node.js 22.

```sh
npm ci
npm test
npm run dev
```

Visit http://localhost:3000/everydle/.

## GitHub Pages

In Settings → Pages, set Source to GitHub Actions, then run the Deploy Everydle workflow from Actions. The expected project URL is https://diannemcnamara.github.io/everydle/.

## Existing domain

Build with `npm ci`, `npm test`, and `npm run build`. Upload **the contents** of `out/` to the `everydle/` subdirectory of the existing website's web root (often `public_html/everydle/`). Preserve `_next/`, `play/` and all other files. Serve directory indexes; no Node.js server or database is needed. The default build base path is /everydle. For a dedicated domain root, set NEXT_PUBLIC_BASE_PATH to an empty string before building. The original Google font requires internet access at build time. Do not change the existing domain's DNS to host this subdirectory.

Progress is browser-local, not synchronized across devices or domains.

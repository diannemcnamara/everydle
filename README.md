# Everydle 40

Forked from [JakeO's Everydle](https://github.com/jakeo-dev/everydle). Separate modes with 40 boards per round: 4 letters (5,595 words, 140 rounds, final 35), 5 letters (14,855 words, 372 rounds, final 15), 6 letters (18,195 words, 455 rounds, final 35). Each mode shuffles once and stores campaign progress independently. The previous 100-board save is left intact but is not migrated to the new 40-board campaign.

## Dictionaries

Five-letter words are the original fork's `public/guesses.txt`. The 4/6-letter word banks are extracted from [Wordnik wordlist](https://github.com/wordnik/wordlist/blob/46e6215d0f90356afe9c8ba4be347e7e98cb425c/wordlist-20210729.txt) (MIT license, included in public/LICENSE-WORDNIK.txt). Collins was not used because redistribution rights were not verified. Rare and potentially offensive words may appear.

## Build and deploy

Use Node.js 22. Run `npm ci`, `npm test`, `npm audit --omit=dev`, and `npm run build`. Extract the contents of the static `out/` directory or the Actions artifact into the existing domain's `everydle/` document-root directory; do not upload source, node_modules, or change DNS. The site uses no server runtime or database. Verify the Apache headers and live game after deployment. The generated .htaccess disables indexing and uses a restrictive script CSP; inline style support is needed by the original interface. Existing parent-site security and hosting configuration remain outside this app's control.

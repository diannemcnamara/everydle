import Head from "next/head";

export default function CommonHead(props: { children?: React.ReactNode }) {
  return (
    <Head>
      <meta charSet="UTF-8" />
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      <title>Everydle - 100 Wordles at a time</title>

      <meta
        name="keywords"
        content="everydle, everythingdle, everythingle, worlde, everyle, wordle, word game, wordle unlimited, alldle, aldle, evrythingdle, evrythingle, evrydle, evryle, everythngdle, everythngle, wordle of the day, wordle hint, dordle, quordle, octordle, sedecordle, duotrigordle, sexaginta-quattordle, sexagintaquattordle, polydle, puzzle game, game, daily, wordle variant, every wordle, wordle alternative, daily game, daily wordle, wordle spinoff, daily puzzle, puzzle game, wordle clone, nyt puzzle, nyt game, browser game"
      />
      <meta
        property="description"
        content="Play every Wordle at the same time. For when Dordle, Quordle, Octordle, Sedecordle, Duotrigordle, and Sexaginta-quattordle aren't enough."
      />
      <meta name="robots" content="index, follow" />

      <meta
        property="og:title"
        content="Everydle - 100 Wordles at a time"
      />
      <meta
        property="og:description"
        content="Play every Wordle at the same time. For when Dordle, Quordle, Octordle, Sedecordle, Duotrigordle, and Sexaginta-quattordle aren't enough."
      />
      <meta name="theme-color" content="#00c951" />
      <meta property="og:url" content="https://diannemcnamara.github.io/everydle/" />

      <meta
        name="twitter:title"
        content="Everydle - 100 Wordles at a time"
      />
      <meta
        name="twitter:description"
        content="Play every Wordle at the same time. For when Dordle, Quordle, Octordle, Sedecordle, Duotrigordle, and Sexaginta-quattordle aren't enough."
      />
      <meta name="twitter:url" content="https://diannemcnamara.github.io/everydle/" />
      <meta property="twitter:card" content="summary_large_image" />

      {props.children}
    </Head>
  );
}

import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { parseBank, newCampaign, restoreCampaign, roundAnswers, nextCampaign, roundGames } from "../src/campaign.mjs";
const bank = parseBank(readFileSync(new URL("../public/guesses.txt", import.meta.url), "utf8"));
const score = (word,char,i,answer) => char === answer[i] ? "green" : answer.includes(char) ? "yellow" : "neutral";
test("all 14,855 words appear once in 149 rounds", () => {
  assert.equal(bank.length,14855);
  let c=newCampaign(bank,()=>0.37); const words=[],sizes=[];
  while(c){const a=roundAnswers(c); sizes.push(a.length); words.push(...a); c=nextCampaign(c);}
  assert.equal(sizes.length,149); assert.equal(sizes.at(-1),55);
  assert.ok(sizes.slice(0,-1).every(n=>n===100));
  assert.equal(new Set(words).size,14855); assert.deepEqual([...words].sort(),[...bank].sort());
});
test("save restores the same round and guesses",()=>{
  let c=nextCampaign(newCampaign(bank)); c.guesses=[roundAnswers(c)[0]];
  const restored=restoreCampaign(JSON.stringify(c),bank);
  assert.deepEqual(restored,c); assert.ok(roundGames(restored,score)[0].solved);
  assert.equal(roundGames(restored,score).length,100);
  assert.deepEqual(nextCampaign(restored).guesses,[]);
  assert.equal(restoreCampaign('{"offset":0}',bank),null);
});
test("accumulated greens solve a board and stop recording later guesses",()=>{
  const c={order:["CRANE"],offset:0,guesses:["CRATE","PLANE","APPLE"]};
  const g=roundGames(c,score)[0]; assert.ok(g.solved); assert.equal(g.guessedLetters.filter(l=>l.pos>=0).length,5);
  assert.equal(g.guessedLetters.some(l=>l.char==="P" && l.setPos===1),false);
});

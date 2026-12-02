import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { parseBank, newCampaign, restoreCampaign, roundAnswers, nextCampaign, roundGames, saveKey } from "../src/campaign.mjs";
const counts={4:5595,5:14855,6:18195};
const score=(w,ch,i,a)=>ch===a[i]?"green":a.includes(ch)?"yellow":"neutral";
for (const n of [4,5,6]) {
 const file=n===5?"guesses.txt":`words-${n}.txt`;
 const bank=parseBank(readFileSync(new URL("../public/"+file,import.meta.url),"utf8"),n);
 test(`mode ${n} uses every unique word once, in rounds of 40`,()=>{
  assert.equal(bank.length,counts[n]); let c=newCampaign(bank,()=>0.37),seen=[],sizes=[];
  while(c){const a=roundAnswers(c);sizes.push(a.length);seen.push(...a);c=nextCampaign(c);}
  assert.equal(sizes.length,Math.ceil(bank.length/40));assert.equal(sizes.at(-1),bank.length%40||40);
  assert.ok(sizes.slice(0,-1).every(x=>x===40));assert.equal(new Set(seen).size,bank.length);
 });
 test(`mode ${n} restores progress and solves full-length words`,()=>{
  let c=nextCampaign(newCampaign(bank));c.guesses=[roundAnswers(c)[0]];
  assert.deepEqual(restoreCampaign(JSON.stringify(c),bank),c);
  assert.ok(roundGames(c,score)[0].solved);assert.equal(roundGames(c,score)[0].guessedLetters.filter(l=>l.pos>=0).length,n);
  assert.equal(roundGames(c,score).length,40);assert.deepEqual(nextCampaign(c).guesses,[]);
  assert.equal(restoreCampaign("{}",bank),null);
 });
}
test("save keys are separate",()=>assert.equal(new Set([4,5,6].map(saveKey)).size,3));

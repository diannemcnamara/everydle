// The bank is shuffled once, so rounds cannot overlap.
export const ROUND_SIZE = 40;
export const saveKey = length => `everydle40:v1:${length}:campaign`;

export function parseBank(text,length=5){return [...new Set(text.split(/\s+/).map(w=>w.trim().toUpperCase()).filter(w=>w.length===length && /^[A-Z]+$/.test(w)))];}

export function newCampaign(bank,random=Math.random){const order=[...bank];for(let i=order.length-1;i>0;i--){const j=Math.floor(random()*(i+1));[order[i],order[j]]=[order[j],order[i]];}return {order,offset:0,guesses:[]};}

export function restoreCampaign(raw,bank){try{const s=JSON.parse(raw),valid=new Set(bank);if(!s||!Array.isArray(s.order)||s.order.length!==bank.length||new Set(s.order).size!==bank.length||!s.order.every(w=>valid.has(w))||!Number.isInteger(s.offset)||s.offset<0||s.offset>=bank.length||s.offset%ROUND_SIZE!==0||!Array.isArray(s.guesses)||new Set(s.guesses).size!==s.guesses.length||!s.guesses.every(w=>valid.has(w)))return null;return {order:s.order,offset:s.offset,guesses:s.guesses};}catch{return null;}}

export function roundAnswers(c){return c.order.slice(c.offset,c.offset+ROUND_SIZE);}

export function nextCampaign(c){return c.offset+ROUND_SIZE>=c.order.length?null:{order:c.order,offset:c.offset+ROUND_SIZE,guesses:[]};}

export function roundGames(c,getLetterColor){return roundAnswers(c).map(answer=>{const letters=new Map(),greens=new Set();for(const word of c.guesses){for(let k=0;k<answer.length;k++){const char=word[k],color=getLetterColor(word,char,k,answer),pos=color==="green"?k:color==="yellow"?-1:-2,key=char+":"+k,old=letters.get(key);if(!old||(pos>=0&&old.pos===-1))letters.set(key,{char,pos,setPos:k});if(pos>=0)greens.add(k);}if(greens.size===answer.length)break;}return {answer,solved:greens.size===answer.length,guessedLetters:[...letters.values()]};});}

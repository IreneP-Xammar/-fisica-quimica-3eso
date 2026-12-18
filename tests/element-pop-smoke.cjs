const assert=require("node:assert/strict"), fs=require("node:fs"), vm=require("node:vm");
const PopEngine=require("../games/element-pop/engine.js");
const window={};vm.runInNewContext(fs.readFileSync("games/element-pop/content.js","utf8"),{window});
const config=window.ElementPopContent;
assert.equal(config.items.length,94);
assert.equal(new Set(config.items.map(x=>x.value)).size,94);
assert.ok(config.items.every(x=>/^[A-Z][a-z]?$/.test(x.value)&&x.name));
let seed=123456;const random=()=>((seed=(seed*1664525+1013904223)>>>0)/2**32);
const events=[];
const engine=new PopEngine(config,{random,onEvent:e=>events.push(e.type)});
engine.start();
assert.equal(engine.phase,"ready");
engine.tick(config.readyMs);
assert.equal(engine.phase,"play");
assert.equal(engine.slots.filter(Boolean).length,1);
assert.ok(engine.slots.some(x=>x?.correct));
const first=engine.slots.findIndex(Boolean);
const firstId=engine.slots[first].id;
engine.select(first,firstId+1);assert.equal(engine.score,0);assert.equal(engine.errors,0);
engine.select(first,firstId);
assert.equal(engine.score,100);
engine.select(first);
assert.equal(engine.score,100);
function place(correct){
  const item=correct?engine.target:engine.pool().find(x=>x!==engine.target);
  const index=engine.slots.findIndex(x=>!x);
  engine.slots[index]={correct,item,expiresAt:engine.time+100};
  return index;
}
engine.select(place(false));assert.equal(engine.errors,1);
engine.select(place(false));assert.equal(engine.errors,2);
engine.select(place(true));assert.equal(engine.errors,0);
engine.pause();const t=engine.time;engine.tick(99999);assert.equal(engine.time,t);
engine.resume();engine.select(place(false));
engine.slots.fill(null);
engine.nextAt=engine.time+1000;
place(false);engine.tick(101);assert.equal(engine.errors,1);
place(true);engine.tick(101);assert.equal(engine.errors,2);
place(true);engine.tick(101);assert.equal(engine.phase,"lost");assert.equal(engine.errors,3);
engine.start();assert.equal(engine.score,0);assert.equal(engine.errors,0);
for(let level=0;level<5;level++){
  assert.equal(engine.level,level);
  engine.first=true;engine.refill();assert.equal(engine.bag.length,20);
  assert.equal(engine.bag.filter(Boolean).length,[15,12,10,7,4][level]);assert.ok(engine.bag[0]);
  engine.tick(config.readyMs);
  for(let i=0;i<10;i++){engine.slots.fill(null);engine.select(place(true));}
}
assert.equal(engine.phase,"won");assert.equal(engine.score,5000);
assert.ok(events.includes("miss")&&events.includes("wrong")&&events.includes("lose")&&events.includes("win"));
console.log("PASS: 94 elements, 5 nivells, proporcions, puntuació, caducitats, errors i reinici, pausa, victòria.");

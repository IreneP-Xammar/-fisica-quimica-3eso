// Run from the repository root: node tests/atom-builder-redux-smoke.cjs
// Test the unchanged game in a minimal DOM simulation, without a browser.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const path='games/atom-builder-redux/',ids=new Map();
class Elem {
 constructor(tag='div'){this.tag=tag;this.children=[];this.attrs={};this.style={};this.disabled=false;this.value=0;this.className='';this._text=''}
 set id(x){this._id=x;ids.set(x,this)}
 get id(){return this._id}
 set textContent(x){this._text=String(x);this.children=[]}
 get textContent(){return this._text+this.children.map(c=>typeof c==='string'?c:c.textContent).join('')}
 setAttribute(k,v){this.attrs[k]=String(v)}
 getAttribute(k){return this.attrs[k]}
 append(...x){this.children.push(...x)}
 replaceChildren(...x){this._text='';this.children=x}
 click(){if(!this.disabled)this.onclick?.()}
}
const html=fs.readFileSync(path+'index.html','utf8');
for(const m of html.matchAll(/<([\w-]+)[^>]*\sid="([^"]+)"[^>]*>/g)){const e=new Elem(m[1]);e.id=m[2];e.disabled=/\bdisabled\b/.test(m[0])}
const el=id=>{assert.ok(ids.has(id),'DOM id '+id);return ids.get(id)};
const data=new Map(),storage={getItem:k=>data.get(k)??null,setItem:(k,v)=>data.set(k,String(v))};
const math=Object.create(Math);math.random=()=>0;
const completions=[];let session;
const ctx=vm.createContext({window:{FQSession:{bind:(id,getScore)=>session={id,getScore},complete:(id,score)=>completions.push({id,score})}},document:{getElementById:el,createElement:t=>new Elem(t),createElementNS:(_,t)=>new Elem(t)},localStorage:storage,Math:math,console});
for(const f of ['shared/scores.js','shared/audio.js',path+'game.js'])vm.runInContext(fs.readFileSync(f,'utf8'),ctx);
const state=()=>vm.runInContext('({score,errors,level,target,state,locked,done})',ctx);
const buttons=vm.runInContext('buttons',ctx);
const btn=(g,i,j)=>buttons.find(b=>b.g===g&&b.i===i&&b.j===j).b;
assert.equal(buttons.length,36);
assert.equal(el('orbitals').children.length,4);
for(const g of ['4s','3d','4p'])assert.ok(buttons.some(b=>b.g===g));
function answer(){
 const {target}=state();let remaining=target.z-target.q;
 el('clear').click();
 for(const [g,k] of [['1s',1],['2s',1],['2p',3],['3s',1],['3p',3],['4s',1],['3d',5],['4p',3]]){
  const n=Math.min(remaining,k*2);remaining-=n;
  // Hund: fill the first spin of each orbital, then pair the electrons.
  for(let i=0;i<Math.min(n,k);i++)btn(g,i,0).click();
  for(let i=0;i<Math.max(0,n-k);i++)btn(g,i,1).click();
 }
 assert.equal(el('total').textContent,'Electrons incorporats: '+(target.z-target.q));
 el('check').click();
}
assert.equal(state().level,1);assert.equal(el('next').disabled,true);
assert.equal(btn('4p',2,1).getAttribute('aria-pressed'),'false');
btn('4p',2,1).click();assert.equal(btn('4p',2,1).getAttribute('aria-pressed'),'true');assert.equal(el('total').textContent,'Electrons incorporats: 1');
el('check').click();assert.equal(state().errors,1);assert.match(el('feedback').textContent,/4p/);
btn('4p',2,1).click();assert.equal(el('total').textContent,'Electrons incorporats: 0');
answer();assert.equal(state().errors,0);assert.equal(state().score,100);assert.equal(el('feedback').className,'good');assert.equal(el('check').disabled,true);
assert.ok(buttons.every(x=>x.b.disabled));
el('next').click();for(let i=0;i<3;i++)el('check').click();assert.equal(state().done,true);assert.equal(state().errors,3);assert.match(el('feedback').textContent,/GAME OVER/);assert.equal(JSON.parse(data.get('fq-arcade:scores:v1'))['atom-builder-redux'],100);
assert.equal(completions.length,0);assert.equal(session.getScore(),100);
el('next').click();assert.equal(state().score,0);assert.equal(state().errors,0);assert.equal(state().level,1);
let sawIon=false,testedHund=false;
for(let round=0;round<30;round++){
 assert.equal(state().level,Math.floor(round/10)+1);
 if(state().target.q!==0)sawIon=true;
 if(!testedHund&&state().target.z===6&&state().target.q===0){
  // Carbon: correct total, but a prematurely paired 2p orbital violates Hund.
  for(const g of ['1s','2s']){btn(g,0,0).click();btn(g,0,1).click()}
  btn('2p',0,0).click();btn('2p',0,1).click();
  assert.equal(el('total').textContent,'Electrons incorporats: 6');
  el('check').click();assert.equal(state().errors,1);assert.match(el('feedback').textContent,/2p/);
  testedHund=true;
 }
 answer();assert.equal(state().score,(round+1)*100);assert.equal(state().errors,0);if(round<29)el('next').click();
}
assert.ok(sawIon,'tested ionic target');assert.ok(testedHund,'tested Hund rule');assert.equal(state().done,true);assert.equal(state().score,3000);assert.match(el('feedback').textContent,/PARTIDA COMPLETADA/);assert.equal(JSON.parse(data.get('fq-arcade:scores:v1'))['atom-builder-redux'],3000);
assert.deepEqual(completions,[{id:"atom-builder-redux",score:3000}]);assert.equal(session.id,"atom-builder-redux");assert.equal(session.getScore(),3000);
el('sound').click();assert.equal(el('sound').getAttribute('aria-pressed'),'true');el('volume').value=73;el('volume').oninput();assert.equal(data.get('fq:volume'),'0.73');
console.log('PASS: all 36 spin buttons, extra sublevels, Hund, 30 rounds, 3 levels, ions, errors, restart, score, electron count, audio preferences (DOM simulation).')

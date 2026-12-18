const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
// Run from the repository root: node tests/atom-builder-smoke.cjs
const path='games/atom-builder/';
const ids=new Map();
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
const math=Object.create(Math); math.random=()=>0;
const completions=[];let session;
const ctx=vm.createContext({window:{FQSession:{bind:(id,getScore)=>session={id,getScore},complete:(id,score)=>completions.push({id,score})}},document:{getElementById:el,createElement:t=>new Elem(t),createElementNS:(_,t)=>new Elem(t)},localStorage:storage,Math:math,console});
for(const f of ['shared/scores.js','shared/audio.js',path+'game.js'])vm.runInContext(fs.readFileSync(f,'utf8'),ctx);
const state=()=>vm.runInContext('({score,errors,level,target,counts,locked,done})',ctx);
function answer(){const {target}=state();let expected=[target.z,target.a-target.z,target.z-target.q];for(let i=0;i<3;i++){while(state().counts[i]>expected[i])el('minus'+i).click();while(state().counts[i]<expected[i])el('plus'+i).click()}assert.equal(el('particles').children.length,expected.reduce((a,b)=>a+b));assert.match(el('model').getAttribute('aria-label'),/protons.*neutrons.*electrons/);el('check').click()}
assert.equal(state().level,1);assert.equal(el('next').disabled,true);
el('plus0').click(); el('clear').click();assert.equal(state().counts[0],0);assert.equal(state().errors,0);
el('check').click();assert.equal(state().errors,1);assert.equal(el('feedback').className,'bad');assert.equal(el('next').disabled,true);
answer();assert.equal(state().errors,0);assert.equal(state().score,100);assert.equal(el('feedback').className,'good');assert.equal(el('check').disabled,true);assert.equal(el('next').disabled,false);
el('next').click();for(let i=0;i<3;i++)el('check').click();assert.equal(state().done,true);assert.equal(state().errors,3);assert.match(el('feedback').textContent,/GAME OVER/);assert.equal(JSON.parse(data.get('fq-arcade:scores:v1'))['atom-builder'],100);
assert.equal(completions.length,0);assert.equal(session.getScore(),100);
el('next').click();assert.equal(state().score,0);assert.equal(state().errors,0);assert.equal(state().level,1);
let sawIon=false;
for(let round=0;round<30;round++){assert.equal(state().level,Math.floor(round/10)+1);if(state().target.q!==0)sawIon=true;answer();assert.equal(state().score,(round+1)*100);assert.equal(state().errors,0);if(round<29)el('next').click()}
assert.ok(sawIon,'tested ionic target');assert.equal(state().done,true);assert.equal(state().score,3000);assert.match(el('feedback').textContent,/PARTIDA COMPLETADA/);assert.equal(JSON.parse(data.get('fq-arcade:scores:v1'))['atom-builder'],3000);
assert.deepEqual(completions,[{id:"atom-builder",score:3000}]);assert.equal(session.id,"atom-builder");assert.equal(session.getScore(),3000);
el('sound').click();assert.equal(el('sound').getAttribute('aria-pressed'),'true');el('volume').value=73;el('volume').oninput();assert.equal(data.get('fq:volume'),'0.73');
console.log('PASS: 30 correct rounds across 3 levels, ion, error reset, game over after 3 wrong answers, restart, score, particle counts, audio preferences (DOM simulation).')

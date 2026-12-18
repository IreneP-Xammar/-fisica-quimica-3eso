// Shared navigation and victory dialog, using a minimal DOM simulation.
const assert=require("node:assert/strict"),vm=require("node:vm"),fs=require("node:fs");
class Node {
  constructor(tag){this.tag=tag;this.children=[];this.attrs={};this.events={};this.open=false;this.textContent="";}
  setAttribute(name,value){this.attrs[name]=value;}
  addEventListener(type,fn,opts){(this.events[type]??=[]).push({fn,once:opts?.once});}
  emit(type,ev={}){for(const listener of [...(this.events[type]??[])]){if(listener.once)this.events[type]=this.events[type].filter(x=>x!==listener);listener.fn(ev);}}
  append(...children){this.children.push(...children);}
  showModal(){assert.equal(this.tag,"dialog");this.open=true;}
  close(){if(this.open){this.open=false;this.emit("close");}}
}
function setup(id){
  const data=new Map(),storage={getItem:k=>data.get(k)??null,setItem:(k,v)=>data.set(k,String(v))};
  const link=new Node("a");link.href="https://example.test/arcade/index.html";
  const body=new Node("body"),navigations=[];
  const window={location:{assign:url=>navigations.push(url)}};
  const document={querySelector:s=>{assert.equal(s,".catalog-back");return link},createElement:t=>new Node(t),body};
  const context=vm.createContext({window,document,localStorage:storage});
  for(const path of ["shared/scores.js","shared/session.js"])vm.runInContext(fs.readFileSync(path,"utf8"),context);
  let score=0;
  window.FQSession.bind(id,()=>score);
  return {link,body,window,navigations,record:()=>window.FQScores.read()[id],score:n=>score=n};
}
const s=setup("element-pop");
s.link.emit("click");assert.equal(s.record(),undefined);
s.score(1200);s.link.emit("click");assert.equal(s.record(),1200);
s.score(700);s.link.emit("click");assert.equal(s.record(),1200);
s.score(1800);s.link.emit("auxclick",{button:1});assert.equal(s.record(),1800);
s.score(1900);s.link.emit("auxclick",{button:2});assert.equal(s.record(),1800);
for(const [id,score,method] of [["atom-builder",3000,"menu"],["element-beat",5000,"close"],["element-pop-redux",5000,"escape"]]){
  const t=setup(id);
  t.window.FQSession.complete("other-game",score);assert.equal(t.body.children.length,0);
  t.score(score);t.window.FQScores.save(id,score);
  t.window.FQSession.complete(id,score);t.window.FQSession.complete(id,score);
  assert.equal(t.body.children.length,1);
  const d=t.body.children[0];assert.equal(d.open,true);
  assert.equal(d.attrs["aria-labelledby"],"sa-finish-title");
  assert.equal(d.children[2].textContent,"Enhorabona!");
  assert.equal(d.children[4].textContent.replace(/[.\s]/g,""),score+"punts");
  assert.equal(d.children[5].textContent,"Menú principal");
  assert.equal(d.children[0].attrs["aria-label"],"Tanca i torna al menú principal");
  assert.equal(t.navigations.length,0);
  if(method==="menu")d.children[5].emit("click");
  else if(method==="close")d.children[0].emit("click");
  else d.close(); // native Escape closes the dialog and dispatches close
  assert.equal(d.open,false);
  assert.deepEqual(t.navigations,[t.link.href]);assert.equal(t.record(),score);
}
console.log("PASS: sortida voluntària, rècord màxim local, modal únic, puntuació final i retorn al menú principal amb els dos botons o tancament natiu.");

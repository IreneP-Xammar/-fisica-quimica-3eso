// Proves del panell docent i de la configuració d'aula (DOM simulat).
const assert=require("node:assert/strict"),vm=require("node:vm"),fs=require("node:fs"),path=require("node:path");
const read=p=>fs.readFileSync(p,"utf8");
class Node {
  constructor(tag="div"){
    this.tag=tag;this.children=[];this.attrs={};this.events={};this.dataset={};
    this.value="";this.checked=false;this.disabled=false;this.hidden=false;
    this.className="";this.classList={contains:n=>this.className.split(/\s+/).includes(n)};
    this.textContent="";
  }
  append(...nodes){this.children.push(...nodes);}
  replaceChildren(...nodes){this.children=[...nodes];}
  setAttribute(name,val){this.attrs[name]=String(val);}
  removeAttribute(name){delete this.attrs[name];if(name==="href")delete this.href;}
  addEventListener(name,fn){(this.events[name]??=[]).push(fn);}
  async fire(name,ev={}){for(const fn of this.events[name]??[])await fn(ev);}
  scrollIntoView(){}
  get options(){return this.children;}
  add(n){this.children.push(n);}
  remove(i){this.children.splice(i,1);}
}
function Option(name,value){return {name,value};}
function setup(search="",page="index.html") {
  const href="https://example.test/arcade/"+page+search;
  const nodes=Object.fromEntries(["games","records","status","course","topic","catalog","classroom-notice","teacher-link","brand","discipline","teacher-course","silent","teacher-games","copy","preview","share-url","game-count","summary","copy-status","selection-actions","select-all","clear-all","sound","volume","music","music-volume","music-credit","back"].map(id=>[id,new Node()]));
  nodes.brand.href=nodes.back.href="https://example.test/arcade/index.html";
  for(const id of ["course","topic"]){nodes[id].add(new Option("Tots","all"));nodes[id].value="all";}
  const html=read("index.html");
  const filters=[...html.matchAll(/<button([^>]*)data-filter="([^"]+)"[^>]*>/g)].map(([,attrs,filter])=>{
    const b=new Node("button");b.className=attrs.match(/class="([^"]+)"/)?.[1]||"";b.dataset.filter=filter;return b;
  });
  const counts=[...html.matchAll(/data-count="([^"]+)"/g)].map(([,count])=>{const n=new Node("small");n.dataset.count=count;return n;});
  const radios=["all","manual"].map(v=>{const n=new Node("input");n.value=v;n.checked=v==="all";return n;});
  const preferences=new Map([["fq:sound","true"],["fq:music","true"],["fq:volume","0.7"],["fq:music-volume","0.6"]]);
  let audioContexts=0,clipboard="";
  class Audio { constructor(){audioContexts++;throw Error("No s'hauria de crear un AudioContext en silenci");} }
  const window={location:{href,search},FQScores:{read:()=>({"element-pop":100,"mohs-lab":500,"cell-builder":200})},AudioContext:Audio};
  const document={
    getElementById:id=>nodes[id],
    querySelector:s=>s===".brand"?nodes.brand:s===".catalog-back"?nodes.back:nodes[s.slice(1)],
    querySelectorAll:s=>s==="[data-filter]"?filters:s==="[data-count]"?counts:radios,
    createElement:t=>new Node(t)
  };
  const ctx=vm.createContext({window,document,URL,URLSearchParams,Option,atob,localStorage:{getItem:k=>preferences.get(k)??null,setItem:(k,v)=>preferences.set(k,String(v))},navigator:{clipboard:{writeText:async v=>{clipboard=v;}}}});
  const run=p=>vm.runInContext(read(p),ctx);
  run("shared/classroom.js");run("shared/catalog.js");
  return {nodes,filters,radios,window,run,preferences,get audioContexts(){return audioContexts;},get clipboard(){return clipboard;}};
}
async function test(){
  const teacher=setup("","docent.html");teacher.run("shared/teacher.js");
  const t=teacher.nodes;
  assert.equal(t["teacher-games"].children.length,16);
  assert.equal(new URL(t["share-url"].value).search,"?aula=1");
  t.discipline.value="quimica";await t.discipline.fire("change");
  assert.equal(t["teacher-games"].children.length,11);
  t["teacher-course"].value="3r ESO";await t["teacher-course"].fire("change");
  teacher.radios[0].checked=false;teacher.radios[1].checked=true;await teacher.radios[1].fire("change");
  assert.equal(t.copy.disabled,true);
  for(const card of t["teacher-games"].children){
    const title=card.children.at(-1).children[0].textContent;
    if(["Element Pop","Atom Builder"].includes(title)){card.children[0].checked=true;await card.children[0].fire("change");}
  }
  t.silent.checked=true;await t.silent.fire("change");
  const url=new URL(t["share-url"].value),params=url.searchParams;
  assert.equal(params.get("disciplina"),"quimica");assert.equal(params.get("curs"),"3r ESO");
  assert.equal(params.get("silenci"),"1");assert.deepEqual(params.getAll("jocs"),["element-pop","atom-builder"]);
  await t.copy.fire("click");assert.equal(teacher.clipboard,url.href);assert.equal(t.preview.href,url.href);
  const student=setup(url.search);student.run("shared/home.js");
  assert.equal(student.nodes.games.children.length,2);
  assert.equal(student.nodes["teacher-link"].hidden,true);
  assert.equal(student.nodes["classroom-notice"].hidden,false);
  assert.equal(student.nodes.records.children.length,1);
  assert.equal(student.filters.find(f=>f.dataset.filter==="fisica").hidden,true);
  const card=student.nodes.games.children[0];
  const gameUrl=new URL(card.children.find(n=>n.className==="play").href);
  assert.deepEqual([...gameUrl.searchParams],[...params]);
  assert.equal(card.children.find(n=>n.className==="game-thumbnail").href,gameUrl.href);
  const game=setup(gameUrl.search,"games/element-pop/index.html");game.run("shared/session.js");game.window.FQSession.bind("element-pop",()=>0);
  assert.equal(game.nodes.back.href,url.href);
  game.run("shared/audio.js");game.run("shared/music-tracks.js");game.run("shared/music.js");
  const audio=game.window.FQAudio,music=game.window.FQMusic;
  music.bind("ode");music.start();audio.configure(true,1);audio.unlock();audio.play("hit");
  assert.equal(audio.enabled,false);assert.equal(audio.volume,0);assert.equal(game.audioContexts,0);
  for(const id of ["sound","volume","music","music-volume"])assert.equal(game.nodes[id].disabled,true,id);
  assert.equal(game.preferences.get("fq:sound"),"true");assert.equal(game.preferences.get("fq:music"),"true");
  assert.equal(game.preferences.get("fq:volume"),"0.7");assert.equal(game.preferences.get("fq:music-volume"),"0.6");
  const regular=setup();regular.run("shared/audio.js");
  assert.equal(regular.window.FQAudio.enabled,true);assert.equal(regular.window.FQAudio.volume,0.7);assert.equal(regular.nodes.sound.disabled,false);
  for(const [search,n] of [["?aula=1&disciplina=biologia",2],["?aula=1&curs=1r+ESO",3],["?aula=1&jocs=element-pop&jocs=mohs-lab",2],["?aula=1&jocs=bad-id",0],["?aula=1&jocs=",0],["?aula=1&disciplina=fisica&curs=1r+ESO",0],["?aula=1&silenci=1",16],["",16]]){
    const s=setup(search);s.run("shared/home.js");assert.equal(s.nodes.games.children.length,n,search);
  }
  for(const g of student.window.FQ_GAMES){
    const html=read(g.url);
    assert.match(html,/shared\/session\.js\?v=panell-20261218/,g.id);
    if(html.includes("shared/audio.js"))assert.match(html,/shared\/audio\.js\?v=panell-20261218/,g.id);
    if(html.includes("shared/music.js"))assert.match(html,/shared\/music\.js\?v=panell-20261218/,g.id);
    assert.ok(html.indexOf("shared/classroom.js")>=0&&html.indexOf("shared/classroom.js")<html.indexOf("shared/session.js"),g.id);
    const scripts=[...html.matchAll(/<script[^>]+src="([^"]+)"/g)].map(m=>read(path.join(path.dirname(g.url),m[1].split("?")[0])));
    assert.ok(scripts.some(s=>/FQSession\??\.bind/.test(s)),g.id);
  }
  console.log("PASS: panell docent, filtres combinats, selecció buida i manual, enllaç copiat, catàleg limitat, rècords, navegació, bloqueig de música i efectes i preservació de preferències.");
}
test().catch(error=>{console.error(error);process.exitCode=1;});

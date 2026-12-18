// Comprova els filtres i el catàleg real amb un DOM simulat, sense dependències.
const fs=require("node:fs"),vm=require("node:vm"),assert=require("node:assert/strict");
const read=p=>fs.readFileSync(p,"utf8");
const html=read("index.html");
const disciplineNames=["fisica","quimica","biologia","geologia","tecnologia"];
class Node {
  constructor(tag="div"){
    this.tag=tag;this.children=[];this.attrs={};this.events={};this.dataset={};
    this.className="";this.classList={contains:n=>this.className.split(/\s+/).includes(n)};
    this.textContent="";this.value="all";
  }
  append(...nodes){this.children.push(...nodes);}
  replaceChildren(...nodes){this.children=[...nodes];}
  setAttribute(name,val){this.attrs[name]=String(val);}
  addEventListener(name,fn){this.events[name]=fn;}
  scrollIntoView(){}
  get options(){return this.children;}
  add(n){this.children.push(n);}
  remove(i){this.children.splice(i,1);}
}
function Option(name,value){return {name,value};}
const nodes=Object.fromEntries(["games","records","status","course","topic","catalog"].map(id=>[id,new Node()]));
for(const id of ["course","topic"])nodes[id].add(new Option("Tots","all"));
const filters=[...html.matchAll(/<button([^>]*)data-filter="([^"]+)"[^>]*>/g)].map(([,attrs,filter])=>{
  const b=new Node("button");b.className=attrs.match(/class="([^"]+)"/)?.[1]||"";b.dataset.filter=filter;return b;
});
const counts=[...html.matchAll(/data-count="([^"]+)"/g)].map(([,count])=>{const n=new Node("small");n.dataset.count=count;return n;});
assert.deepEqual(counts.map(x=>x.dataset.count),disciplineNames);
assert.deepEqual(filters.filter(x=>x.classList.contains("discipline")).map(x=>x.dataset.filter),disciplineNames);
assert.deepEqual(filters.filter(x=>!x.classList.contains("discipline")).map(x=>x.dataset.filter),["all",...disciplineNames]);
const window={FQScores:{read:()=>({"conductivity-connect":1200,"density-lab":400})}};
const document={
  querySelector:s=>nodes[s.slice(1)],
  querySelectorAll:s=>s==="[data-filter]"?filters:counts,
  createElement:tag=>new Node(tag)
};
const ctx=vm.createContext({window,document,Option});
vm.runInContext(read("shared/catalog.js"),ctx);vm.runInContext(read("shared/home.js"),ctx);
assert.equal(nodes.games.children.length,16);
assert.equal(nodes.status.textContent,"16 minijocs disponibles");
assert.equal(counts.find(x=>x.dataset.count==="tecnologia").textContent,"1 minijoc");
assert.ok(nodes.records.children.some(x=>x.textContent==="Conductivity Connect: 1200 punts"));
function click(filter,card=false){
  const button=filters.find(b=>b.dataset.filter===filter&&b.classList.contains("discipline")===card);
  assert.ok(button);button.events.click();
}
const titles=()=>nodes.games.children.map(x=>x.children.find(y=>y.tag==="h3").textContent);
click("tecnologia",true);
assert.equal(nodes.status.textContent,"1 minijoc disponible");assert.deepEqual(titles(),["Conductivity Connect"]);
assert.equal(nodes.games.children[0].className,"game tecnologia");
assert.equal(nodes.games.children[0].children.find(x=>x.className==="game-meta").textContent,"Tecnologia · 2n ESO · Conductivitat elèctrica");
assert.deepEqual(nodes.course.options.map(x=>x.value),["all","2n ESO"]);
assert.deepEqual(nodes.topic.options.map(x=>x.value),["all","Conductivitat elèctrica"]);
nodes.course.value="2n ESO";nodes.course.onchange();
nodes.topic.value="Conductivitat elèctrica";nodes.topic.onchange();
assert.deepEqual(titles(),["Conductivity Connect"]);
assert.equal(filters.filter(b=>b.attrs["aria-pressed"]==="true").length,2);
click("fisica");assert.deepEqual(titles(),["Density Lab"]);
assert.equal(nodes.course.value,"all");assert.equal(nodes.topic.value,"all");
for(const discipline of disciplineNames){
  click(discipline);
  const expected=Array.from(window.FQ_GAMES.filter(g=>g.category===discipline),g=>g.title);
  assert.deepEqual(titles(),expected);
  assert.ok(!nodes.games.children.some(c=>c.children.some(x=>x.textContent.includes("undefined ·"))));
}
click("all");
assert.equal(nodes.games.children.length,16);
for(const category of disciplineNames){
  assert.match(read("shared/memphis-home.css"),new RegExp("\\w*\\."+category+"\\s*\\{--discipline:"));
  assert.match(read("shared/memphis-game.css"),new RegExp("\\w*\\."+category+"\\s*\\{--discipline:"));
}
for(const g of window.FQ_GAMES){
  const body=read(g.url).match(/<body[^>]*class="([^"]+)"/)?.[1].split(/\s+/);
  assert.ok(body?.includes(g.category),g.id+" disciplina incoherent");
}
assert.match(read("games/conductivity-connect/thumbnail.svg"),/Tecnologia · 2n ESO/);
assert.match(read("MECHANICS.md"),/\| \[Conductivity Connect\].*\| Tecnologia \| 2n d'ESO \|/);
console.log("PASS: 5 disciplines, 16 jocs, filtres i comptadors, curs i contingut, rècords i coherència de Tecnologia.");

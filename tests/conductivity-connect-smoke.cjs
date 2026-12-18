const assert=require("node:assert/strict"),fs=require("node:fs"),vm=require("node:vm");
const root="games/conductivity-connect/", read=p=>fs.readFileSync(root+p,"utf8");
const ConnectEngine=require("../"+root+"engine.js");
const window={};vm.runInNewContext(read("content.js"),{window});
const config=window.ConductivityContent;
assert.equal(config.items.length,31);
assert.equal(new Set(config.items.map(x=>x.id)).size,31);
assert.ok(config.items.every(x=>config.categories.some(c=>c.id===x.category)));
assert.deepEqual(Array.from(config.levels,x=>x.size),[4,6,6,8,10]);
let seed=123;const random=()=>((seed=(seed*1664525+1013904223)>>>0)/2**32);
const engine=new ConnectEngine(config,{random});
assert.equal(engine.round.length,4);
const initial=engine.round[0], opposite=initial.category==="conductor"?"insulator":"conductor";
assert.equal(engine.classify(initial.id,opposite).kind,"wrong");
assert.equal(engine.classify(initial.id,opposite).kind,"wrong");
assert.equal(engine.errors,2);
assert.equal(engine.classify(initial.id,initial.category).kind,"correct");
assert.equal(engine.errors,0);assert.equal(engine.score,100);
assert.equal(engine.classify(initial.id,initial.category).kind,"ignored");
assert.equal(engine.score,100);
assert.equal(engine.classify("not-a-material",opposite).kind,"ignored");
engine.reset();
for(let level=0;level<5;level++){
  const seen=new Set();let rounds=0;assert.equal(engine.level,level);
  while(engine.level===level&&engine.phase!=="won"){
    rounds++;
    const board=engine.round;
    assert.equal(board.length,Math.min(config.levels[level].size,(1000-engine.levelScore)/100));
    assert.equal(board.filter(x=>x.category==="conductor").length,board.length/2);
    assert.ok(board.every(x=>x.minLevel<=level+1));
    if(level===3&&rounds===1)assert.ok(board.some(x=>x.id==="graphite"));
    for(const item of board){
      assert.ok(!seen.has(item.id));seen.add(item.id);
      assert.equal(engine.classify(item.id,item.category).kind,"correct");
    }
    assert.equal(engine.links.size,board.length);
    if(engine.phase!=="won"){assert.equal(engine.phase,"round-complete");assert.equal(engine.next(),true);}
  }
  assert.equal(seen.size,10);
}
assert.equal(engine.score,5000);assert.equal(engine.phase,"won");
engine.reset();
const wrongItem=engine.round[0],wrongCategory=wrongItem.category==="conductor"?"insulator":"conductor";
for(let n=0;n<3;n++)engine.classify(wrongItem.id,wrongCategory);
assert.equal(engine.phase,"lost");assert.equal(engine.errors,3);
assert.equal(engine.classify(wrongItem.id,wrongItem.category).kind,"ignored");
engine.reset();assert.equal(engine.score,0);assert.equal(engine.errors,0);

// Integració de l'adaptador: nodes, línies, clics, gest amb punter, errors,
// lot següent i rècord. DOM simulat; no garanteix la maquetació real.
class Node {
  constructor(tag="div"){
    this.tag=tag;this.children=[];this.attrs={};this.events={};this.dataset={};
    this.className="";this.classList={
      add:(...names)=>this.className=[...new Set([...this.className.split(/\s+/).filter(Boolean),...names])].join(" "),
      toggle:(name,on)=>{let xs=this.className.split(/\s+/).filter(Boolean);this.className=(on?[...new Set([...xs,name])]:xs.filter(x=>x!==name)).join(" ");}
    };
    this.textContent="";this.clientWidth=900;this.clientHeight=400;this.clientLeft=0;this.clientTop=0;
  }
  append(...nodes){this.children.push(...nodes);}
  replaceChildren(...nodes){this.children=[...nodes];}
  setAttribute(name,val){this.attrs[name]=String(val);}
  querySelector(sel){return this.children.find(x=>x.className.split(" ").includes(sel.slice(1)));}
  querySelectorAll(sel){assert.equal(sel,"i");return this.children;}
  addEventListener(name,fn){this.events[name]=fn;}
  contains(n){return this.children.includes(n);}
  closest(selector){return selector==="button[data-category]"&&this.dataset.category?this:null;}
  focus(){}
  setPointerCapture(){}
  getBoundingClientRect(){return {left:20,top:30,width:14,height:14};}
}
const nodes=Object.fromEntries(["board","materials","categories","wires","errors","feedback","level","points","progress","error-count","next","restart","sound","volume"].map(id=>[id,new Node()]));
nodes.errors.children=Array.from({length:3},()=>new Node("i"));
let pointTarget=null,saved=[],completions=[],documentEvents={};
const doc={getElementById:id=>nodes[id],createElement:tag=>new Node(tag),createElementNS:(_,tag)=>new Node(tag),elementFromPoint:()=>pointTarget,addEventListener:(name,fn)=>documentEvents[name]=fn};
let session;
const app={FQAudio:{enabled:false,volume:.4,play(){},unlock(){},configure(e,v){this.enabled=e;this.volume=v;}},FQScores:{save:(id,score)=>saved.push({id,score})},FQSession:{bind:(id,getScore)=>{session={id,getScore}},complete:(id,score)=>completions.push({id,score})},addEventListener(){}};
const ctx=vm.createContext({window:app,document:doc});
for(const p of ["content.js","engine.js","game.js"])vm.runInContext(read(p),ctx,{filename:p});
const buttons=()=>nodes.materials.children;
const cat=id=>nodes.categories.children.find(b=>b.dataset.category===id);
const categoryFor=b=>config.items.find(x=>x.name===b.children[0].textContent).category;
const select=b=>b.events.click({detail:0});
assert.equal(buttons().length,4);
const first=buttons()[0],firstCat=categoryFor(first),firstWrong=firstCat==="conductor"?"insulator":"conductor";
select(first);cat(firstWrong).events.click();assert.equal(nodes["error-count"].textContent,"1/3");
cat(firstCat).events.click();assert.equal(nodes["error-count"].textContent,"0/3");assert.equal(nodes.points.textContent,"100 punts");
assert.equal(nodes.wires.children.length,1);
assert.ok(first.attrs["aria-label"].includes("connectat a"));
const second=buttons()[1];
const ev=(x,y)=>({button:0,isPrimary:true,pointerId:1,clientX:x,clientY:y,preventDefault(){}});
pointTarget=null;second.events.pointerdown(ev(20,30));
pointTarget=cat(categoryFor(second));second.events.pointermove(ev(300,120));
assert.equal(nodes.wires.children.length,2);
second.events.pointerup(ev(300,120));assert.equal(nodes.points.textContent,"200 punts");
assert.equal(nodes.wires.children.length,2);
const third=buttons()[2];third.events.pointerdown(ev(20,30));pointTarget=null;
third.events.pointermove(ev(100,30));third.events.pointerup(ev(100,30));
assert.equal(nodes["error-count"].textContent,"0/3");assert.equal(nodes.points.textContent,"200 punts");
for(let i=0;i<30&&nodes.points.textContent!=="5000 punts";i++){
  for(const b of buttons())if(b.attrs["aria-disabled"]!=="true"){select(b);cat(categoryFor(b)).events.click();}
  if(nodes.points.textContent!=="5000 punts"){assert.equal(nodes.next.disabled,false);nodes.next.onclick();}
}
assert.equal(nodes.points.textContent,"5000 punts");assert.equal(nodes.level.textContent,"Nivell 5/5");
assert.deepEqual(saved,[{id:"conductivity-connect",score:5000}]);
  assert.deepEqual(completions,saved);assert.equal(session.id,saved[0].id);assert.equal(session.getScore(),5000);
nodes.restart.onclick();assert.equal(nodes.points.textContent,"0 punts");
const b=buttons()[0],bad=categoryFor(b)==="conductor"?"insulator":"conductor";
select(b);for(let n=0;n<3;n++)cat(bad).events.click();
assert.match(nodes.feedback.textContent,/GAME OVER/);assert.equal(nodes["error-count"].textContent,"3/3");
assert.equal(completions.length,1);assert.equal(saved[1].id,"conductivity-connect");
console.log("PASS: 31 materials, 5 nivells, lots equilibrats, grafit, clic i arrossegament simulats, puntuació, errors, connexions, rècord, victòria, reinici i GAME OVER.");

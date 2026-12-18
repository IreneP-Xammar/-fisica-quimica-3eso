// Prova d'integració del contingut, el motor i l'adaptador de les dues variants.
// DOM simulat; no comprova maquetació, animació ni so al navegador real.
const assert=require("node:assert/strict"), fs=require("node:fs"), vm=require("node:vm");
const read=p=>fs.readFileSync(p,"utf8");
const root="games/element-pop/";
class Node {
  constructor(){
    this.children=[];this.attrs={};this.events={};this.classes=new Set();
    this.classList={toggle:(name,on)=>on?this.classes.add(name):this.classes.delete(name)};
    this.style={setProperty:()=>{}};this.textContent="";this.hidden=false;this.disabled=false;
  }
  set innerHTML(html){this.symbol=new Node();this.html=html;}
  querySelector(selector){assert.equal(selector,".symbol");return this.symbol;}
  querySelectorAll(selector){assert.equal(selector,"i");return this.children;}
  addEventListener(type,fn){this.events[type]=fn;}
  append(child){this.children.push(child);}
  setAttribute(name,value){this.attrs[name]=String(value);}
  focus(){}
  matches(){return false;}
}
function run(reverse){
  const nodes=Object.fromEntries(["feedback","errors","board","target-name","level","points","progress","error-count","pause","overlay","message","details","start","sound","volume"].map(id=>[id,new Node()]));
  nodes.errors.children=Array.from({length:3},()=>new Node());
  let now=0,frame=0,scheduled=new Map(),saved=[],completions=[],events={},seed=7389;
  const math=Object.create(Math);
  math.random=()=>((seed=(seed*1664525+1013904223)>>>0)/2**32);
  const audio={enabled:true,volume:.4,play(){throw Error("audio unavailable");},unlock(){},configure(e,v){this.enabled=e;this.volume=v;}};
  const document={getElementById:id=>nodes[id],createElement:()=>new Node(),addEventListener:(type,fn)=>events[type]=fn,hidden:false};
  let session;
  const musicEvents=[];
  const music={bind:key=>musicEvents.push("bind:"+key),start:()=>musicEvents.push("start"),pause:()=>musicEvents.push("pause"),resume:()=>musicEvents.push("resume"),stop:()=>musicEvents.push("stop")};
  const window={PointerEvent:function(){},FQAudio:audio,FQMusic:music,FQScores:{save:(id,score)=>saved.push({id,score})},FQSession:{bind:(id,getScore)=>{session={id,getScore}},complete:(id,score)=>completions.push({id,score})}};
  const ctx=vm.createContext({window,document,Math:math,performance:{now:()=>now},requestAnimationFrame:fn=>{scheduled.set(++frame,fn);return frame;},cancelAnimationFrame:id=>scheduled.delete(id)});
  function load(path){vm.runInContext(read(path),ctx,{filename:path});}
  load("shared/timed-input.js");load(root+"content.js");load(root+"engine.js");
  if(reverse)load("games/element-pop-redux/game.js");
  load(root+"game.js");
  const bank=window.ElementPopContent.items;
  const target=()=>bank.find(e=>nodes["target-name"].textContent===(reverse?e.value:e.name));
  const buttons=nodes.board.children, label=e=>reverse?e.name:e.value;
  const available=()=>buttons.map((b,i)=>({b,i})).filter(({b})=>b.classes.has("active"));
  const correct=()=>available().find(({b})=>b.symbol.textContent===label(target()));
  const incorrect=()=>available().find(({b})=>b.symbol.textContent!==label(target()));
  const click=x=>x.b.events.click({detail:0,pointerType:""});
  function tick(ms=100){
    now+=ms;
    const queued=[...scheduled];scheduled.clear();queued.forEach(([,fn])=>fn(now));
  }
  function waitFor(fn,limit=800){
    for(let i=0;i<limit;i++){const value=fn();if(value)return value;tick();}
    throw Error("Temps de prova esgotat");
  }
  assert.deepEqual(musicEvents,["bind:mountain"]);nodes.start.onclick();assert.equal(musicEvents.at(-1),"start");assert.ok(target());
  let first=waitFor(correct);
  assert.match(first.b.attrs["aria-label"],new RegExp(label(target()).replace(/[.*+?^${}()|[\]\\]/g,"\\$&")+"$"));
  // Prem un talp correcte just abans que caduqui. El clic derivat
  // d'alliberar el ratolí després del límit no pot perdre ni duplicar l'encert.
  for(let i=0;i<39;i++)tick();
  assert.ok(first.b.classes.has("active"));
  first.b.events.pointerdown({button:0,isPrimary:true,pointerType:"mouse"});
  assert.equal(nodes.points.textContent,"100 punts");
  for(let i=0;i<9;i++)tick();
  first.b.events.click({detail:1,pointerType:"mouse"});
  assert.equal(nodes.points.textContent,"100 punts");
  assert.equal(nodes["error-count"].textContent,"0/3");
  // Tecla numèrica també selecciona la diana visible.
  first=waitFor(correct);
  events.keydown({key:String(first.i+1),target:new Node(),preventDefault(){}});
  assert.equal(nodes.points.textContent,"200 punts");
  // Comprova que clicar un distractor suma un error i un encert el reinicia.
  const wrong=waitFor(()=>{if(incorrect())return incorrect();if(correct())click(correct());});
  click(wrong);assert.equal(nodes["error-count"].textContent,"1/3");
  click(waitFor(correct));assert.equal(nodes["error-count"].textContent,"0/3");
  nodes.pause.onclick();assert.equal(musicEvents.at(-1),"pause");assert.equal(nodes.pause.textContent,"Continua");
  const before=nodes.points.textContent;for(let i=0;i<100;i++)tick();
  assert.equal(nodes.points.textContent,before);nodes.pause.onclick();assert.equal(musicEvents.at(-1),"resume");
  // Recorre els cinc nivells i verifica la correspondència de totes les dianes.
  let seen=new Set();
  for(let i=0;i<15000 && nodes.message.textContent!=="Partida completada!";i++){
    if(target())seen.add(target().value);
    if(correct())click(correct());
    tick();
  }
  assert.equal(nodes.points.textContent,"5000 punts");assert.equal(nodes.level.textContent,"Nivell 5/5");
  assert.equal(seen.size,5);
  assert.deepEqual(saved,[{id:reverse?"element-pop-redux":"element-pop",score:5000}]);
  assert.equal(musicEvents.at(-1),"stop");assert.deepEqual(completions,saved);assert.equal(session.id,saved[0].id);assert.equal(session.getScore(),5000);
  nodes.start.onclick();assert.equal(musicEvents.at(-1),"start");assert.equal(nodes["error-count"].textContent,"0/3");
  assert.equal(nodes.points.textContent,"0 punts");
  // Totes les respostes visibles han de correspondre al sentit correcte.
  const restarted=waitFor(correct);assert.equal(restarted.b.symbol.textContent,label(target()));
  for(let i=0;i<2000&&nodes.message.textContent!=="GAME OVER";i++)tick();
  assert.equal(nodes.message.textContent,"GAME OVER");assert.equal(musicEvents.at(-1),"stop");
  assert.equal(nodes["error-count"].textContent,"3/3");
  assert.equal(completions.length,1);assert.equal(saved[1].id,reverse?"element-pop-redux":"element-pop");
}
run(false);run(true);
const redux=read("games/element-pop-redux/index.html");
assert.ok(redux.indexOf('src="game.js"')<redux.indexOf('src="../element-pop/game.js"'));
assert.match(redux,/Troba el nom de:/);
console.log("PASS: dues direccions, punter abans de caducitat, clic posterior sense duplicar, so fallit, teclat, cinc nivells, rècords independents i GAME OVER (DOM simulat).");

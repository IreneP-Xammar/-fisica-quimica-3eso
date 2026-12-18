// Proves del gest de punter, els clics natius i els dos Beat amb DOM simulat.
const assert=require("node:assert/strict"),fs=require("node:fs"),vm=require("node:vm");
const read=p=>fs.readFileSync(p,"utf8");
const {overlapsBand}=require("../shared/timed-input.js");
for(const height of [210,300,400]){
  const half=34/height*50;
  assert.equal(overlapsBand(70-half+.01,34,height,70,84),true);
  assert.equal(overlapsBand(84+half-.01,34,height,70,84),true);
  assert.equal(overlapsBand(70-half-.01,34,height,70,84),false);
  assert.equal(overlapsBand(84+half+.01,34,height,70,84),false);
}
class Node {
  constructor(tag="div"){
    this.tag=tag;this.children=[];this.attrs={};this.events={};this.classes=new Set();
    this.classList={add:(...names)=>names.forEach(x=>this.classes.add(x)),remove:(...names)=>names.forEach(x=>this.classes.delete(x)),toggle:(name,on)=>on?this.classes.add(name):this.classes.delete(name)};
    this.textContent="";this.style={};this.offsetHeight=34;this.clientHeight=300;this.disabled=false;
  }
  append(...children){for(const c of children){this.children.push(c);c.parent=this;}}
  replaceChildren(...children){this.children=[];this.append(...children);}
  remove(){if(this.parent)this.parent.children=this.parent.children.filter(x=>x!==this);}
  setAttribute(name,value){this.attrs[name]=String(value);}
  addEventListener(type,fn){this.events[type]=fn;}
  dispatch(type,event){this.events[type]?.(event);}
}
function run(game){
  const nodes=Object.fromEntries(["keys","error-leds","error-count","errors","level","points","progress","misses","sound","volume","notes","field","message","overlay","start","pause","feedback"].map(id=>[id,new Node()]));
  let now=0,frame=0,scheduled=new Map(),saved=[],completions=[],events={},seed=3712;
  const math=Object.create(Math);
  math.random=()=>((seed=(seed*1664525+1013904223)>>>0)/2**32);
  // Un dispositiu de so que falla no ha d'interrompre la partida.
  const audio={enabled:true,volume:.4,play(){throw Error("audio unavailable");},unlock(){},configure(e,v){this.enabled=e;this.volume=v;}};
  const document={getElementById:id=>nodes[id],createElement:tag=>new Node(tag),createTextNode:text=>({textContent:text}),addEventListener:(type,fn)=>events[type]=fn,hidden:false};
  let session;
  const musicEvents=[];
  const music={bind:key=>musicEvents.push("bind:"+key),start:()=>musicEvents.push("start"),pause:()=>musicEvents.push("pause"),resume:()=>musicEvents.push("resume"),stop:()=>musicEvents.push("stop")};
  const window={PointerEvent:function(){},FQAudio:audio,FQMusic:music,FQScores:{save:(id,score)=>saved.push({id,score})},FQSession:{bind:(id,getScore)=>{session={id,getScore}},complete:(id,score)=>completions.push({id,score})}};
  const ctx=vm.createContext({window,document,Math:math,performance:{now:()=>now},setTimeout:()=>0,requestAnimationFrame:fn=>{scheduled.set(++frame,fn);return frame;},cancelAnimationFrame:id=>scheduled.delete(id)});
  function load(path){vm.runInContext(read(path),ctx,{filename:path});}
  load("shared/timed-input.js");load("games/"+game+"/game.js");
  const readState=js=>vm.runInContext(js,ctx);
  const buttons=nodes.keys.children;
  function tick(ms=50){now+=ms;const queue=[...scheduled];scheduled.clear();queue.forEach(([,fn])=>fn(now));}
  function waitFor(fn,limit=1200){
    for(let i=0;i<limit;i++){const value=fn();if(value)return value;tick();}
    throw Error(game+" temps de prova esgotat");
  }
  const pointer={button:0,isPrimary:true,pointerType:"mouse"};
  function hit(slot,method="pointer"){
    if(method==="keyboard")events.keydown({key:String(slot+1),preventDefault(){}});
    else if(method==="native")buttons[slot].dispatch("click",{detail:0,pointerType:""});
    else{
      buttons[slot].dispatch("pointerdown",pointer);
      // Allibera el botó després: no pot tornar a comptar com a encert o error.
      buttons[slot].dispatch("click",{detail:1,pointerType:"mouse"});
    }
  }
  assert.deepEqual(musicEvents,["bind:ode"]);
  nodes.start.onclick();nodes.pause.onclick();nodes.pause.onclick();
  assert.deepEqual(musicEvents,["bind:ode","start","pause","resume"]);
  waitFor(()=>readState('state==="play"&&notes.length>0'));
  let n=readState("notes[0]");hit(n.slot);
  assert.equal(nodes.points.textContent,"0 punts");
  assert.equal(nodes["error-count"].textContent,"1/7");assert.match(nodes.feedback.textContent,/Massa aviat/);
  n=waitFor(()=>readState("notes.find(n=>n.ready&&n.y<70)"));
  assert.ok(n.el.classes.has("ready"));
  hit(n.slot);
  assert.equal(nodes.points.textContent,"100 punts");assert.equal(nodes["error-count"].textContent,"0/7");
  // L'extrem inferior també compta si el cartell encara se solapa amb la franja.
  n=waitFor(()=>readState("notes.find(n=>n.ready&&n.y>84)"));
  assert.ok(n.el.classes.has("ready"));hit(n.slot,"native");
  assert.equal(nodes.points.textContent,"200 punts");
  // El teclat numèric conserva la mateixa validació.
  n=waitFor(()=>readState("notes.find(n=>n.ready)"));hit(n.slot,"keyboard");
  assert.equal(nodes.points.textContent,"300 punts");
  // Recórrer la resta dels nivells amb una pulsació per cartell.
  for(let i=0;i<15000&&readState('state!=="done"');i++){
    const ready=readState("notes.filter(n=>n.ready)");
    for(const n of ready)hit(n.slot);
    tick();
  }
  assert.equal(nodes.points.textContent,"5000 punts");assert.equal(nodes.level.textContent,"Nivell 5/5");
  assert.deepEqual(saved,[{id:game,score:5000}]);
  assert.equal(musicEvents.at(-1),"stop");assert.deepEqual(completions,saved);assert.equal(session.id,saved[0].id);assert.equal(session.getScore(),5000);
  nodes.start.onclick();assert.equal(musicEvents.at(-1),"start");
  assert.equal(nodes.points.textContent,"0 punts");assert.equal(nodes["error-count"].textContent,"0/7");
}
run("element-beat");run("element-beat-redux");
console.log("PASS: vores de la franja, quatre dimensions de la interacció (punter, clic, teclat i so fallit), encerts i puntuacions fins a 5.000 en tots dos Beat.");

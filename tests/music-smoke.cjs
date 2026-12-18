// Test MIDI real + motor amb AudioContext i DOM simulats (sense àudio real).
const assert=require("node:assert/strict"),fs=require("node:fs"),vm=require("node:vm");
const read=p=>fs.readFileSync(p,"utf8");
function setup(initial={},mode="running"){
  const data=new Map(Object.entries(initial)),timers=new Map(),notes=[],contexts=[],events={};
  let timer=0,resolveResume;
  const localStorage={getItem:k=>data.get(k)??null,setItem:(k,v)=>data.set(k,String(v))};
  class Node {
    constructor(){this.listeners={};this.attrs={};this.value=0;}
    setAttribute(k,v){this.attrs[k]=v;}
    addEventListener(name,fn){this.listeners[name]=fn;}
    fire(name){this.listeners[name]();}
  }
  class Audio {
    constructor(){if(mode==="error")throw Error("No audio");this.state=mode==="delayed"?"suspended":"running";this.currentTime=0;this.destination={};contexts.push(this);}
    resume(){return new Promise(resolve=>{resolveResume=()=>{this.state="running";resolve();};});}
    createGain(){return {gain:{value:0,setValueAtTime(){},exponentialRampToValueAtTime(){}},connect(){},disconnect(){}};}
    createOscillator(){
      const node={frequency:{value:0},connect(){},disconnect(){},start(when){this.when=when;notes.push(this);},stop(until){if(until===undefined)this.stopped=true;else this.until=until;}};
      return node;
    }
  }
  const button=new Node(),slider=new Node(),credit=new Node(),back=new Node();
  const window={AudioContext:mode==="unavailable"?undefined:Audio,addEventListener:(name,fn)=>events[name]=fn};
  const document={getElementById:id=>({"music":button,"music-volume":slider,"music-credit":credit})[id],querySelector:()=>back};
  const ctx=vm.createContext({window,document,localStorage,atob,setInterval:fn=>{timers.set(++timer,fn);return timer;},clearInterval:id=>timers.delete(id)});
  for(const path of ["shared/music-tracks.js","shared/music.js"])vm.runInContext(read(path),ctx);
  const api=window.FQMusic;
  function tick(seconds){contexts[0].currentTime+=seconds;[...timers.values()].forEach(fn=>fn());}
  return {api,button,slider,credit,back,window,data,timers,notes,contexts,tick,events,resolve:()=>resolveResume()};
}
async function run(){
  const s=setup();
  for(const [key,track] of Object.entries(s.window.FQMusicTracks)){
    const bytes=Buffer.from(track.midi,"base64");
    assert.deepEqual(bytes,fs.readFileSync("assets/music/"+track.filename));
    const decoded=s.api.decode(track.midi);
    assert.ok(decoded.duration>18&&decoded.duration<35,key);
    assert.ok(decoded.notes.length>90);
    assert.ok(decoded.notes.every(n=>n.duration>0&&n.at>=0&&n.at+n.duration<=decoded.duration+.0001));
    assert.deepEqual([...new Set(decoded.notes.map(n=>n.channel))].sort(),[0,1]);
  }
  assert.throws(()=>s.api.decode(btoa("not a midi")));
  s.api.bind("ode");assert.equal(s.button.textContent,"Música: OFF");assert.equal(s.slider.value,25);assert.match(s.credit.textContent,/Beethoven/);
  s.api.start();assert.equal(s.contexts.length,0);assert.equal(s.notes.length,0);
  s.button.fire("click");assert.equal(s.button.textContent,"Música: ON");assert.equal(s.data.get("fq:music"),"true");
  assert.equal(s.contexts.length,1);assert.equal(s.timers.size,1);assert.ok(s.notes.length>0);
  s.slider.value=62;s.slider.fire("input");assert.equal(s.data.get("fq:music-volume"),"0.62");
  assert.equal(s.data.has("fq:volume"),false);assert.equal(s.data.has("fq:sound"),false);
  for(let i=0;i<30;i++)s.tick(.05);
  s.api.pause();const count=s.notes.length;assert.equal(s.timers.size,0);assert.ok(s.notes.every(n=>n.stopped));
  s.tick(2);assert.equal(s.notes.length,count);
  s.api.resume();assert.equal(s.timers.size,1);
  // Progress across more than one loop with no extra scheduler.
  for(let i=0;i<800;i++)s.tick(.05);
  assert.ok(s.notes.length>count+90);assert.equal(s.timers.size,1);
  s.button.fire("click");assert.equal(s.timers.size,0);assert.equal(s.button.textContent,"Música: OFF");
  s.button.fire("click");assert.equal(s.timers.size,1);
  s.back.fire("click");assert.equal(s.timers.size,0);assert.ok(s.notes.every(n=>n.stopped));
  s.api.resume();assert.equal(s.timers.size,0);
  s.api.start();assert.equal(s.timers.size,1);s.events.pagehide();assert.equal(s.timers.size,0);
  // Pausing while AudioContext.resume is still pending must not start late.
  const delayed=setup({"fq:music":"true","fq:music-volume":"0.62"},"delayed");
  delayed.api.bind("mountain");assert.equal(delayed.slider.value,62);
  delayed.api.start();delayed.api.pause();delayed.resolve();await Promise.resolve();await Promise.resolve();
  assert.equal(delayed.notes.length,0);assert.equal(delayed.timers.size,0);
  delayed.api.resume();assert.equal(delayed.timers.size,1);delayed.api.stop();assert.equal(delayed.timers.size,0);
  const broken=setup({"fq:music":"true"},"error");broken.api.bind("ode");assert.doesNotThrow(()=>broken.api.start());
  assert.equal(broken.button.textContent,"Música: OFF");assert.equal(broken.timers.size,0);
  const unsupported=setup({"fq:music":"true"},"unavailable");unsupported.api.bind("ode");
  assert.equal(unsupported.button.disabled,true);assert.doesNotThrow(()=>unsupported.api.start());
  console.log("PASS: dos MIDI reals, notes i durada, síntesi simulada, bucle, preferències separades, pausa, represa, sortida, error d’àudio i represa cancel·lada.");
}
run().catch(e=>{console.error(e);process.exitCode=1;});

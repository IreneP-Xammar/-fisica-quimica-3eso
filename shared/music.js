// Reproductor dels MIDI locals de Science Arcade. Independència total dels efectes
// sonors i de la lògica dels jocs. Format 0, PPQ, tempo inicial constant.
(() => {
  "use strict";
  function decode(encoded) {
    const bytes=Uint8Array.from(atob(encoded),c=>c.charCodeAt(0));
    const view=new DataView(bytes.buffer);
    const tag=i=>String.fromCharCode(...bytes.slice(i,i+4));
    if(tag(0)!=="MThd"||view.getUint32(4)!==6||view.getUint16(8)!==0||view.getUint16(10)!==1||tag(14)!=="MTrk")throw Error("MIDI no compatible");
    const division=view.getUint16(12),end=22+view.getUint32(18);
    if(!division||division&0x8000||end>bytes.length)throw Error("MIDI no compatible");
    let i=22,tick=0,tempo=500000,finished=false;
    const pending=new Map(),notes=[];
    const byte=()=>{if(i>=end)throw Error("MIDI incomplet");return bytes[i++];};
    function vlq(){let n=0;for(let j=0;j<4;j++){const v=byte();n=(n<<7)|(v&127);if(!(v&128))return n;}throw Error("Delta MIDI no vàlid");}
    while(i<end) {
      tick+=vlq();const status=byte();
      if(status===0xff) {
        const type=byte(),size=vlq();if(i+size>end)throw Error("Metadades MIDI incompletes");
        if(type===0x51){if(size!==3||tick!==0)throw Error("Canvi de tempo no compatible");tempo=bytes[i]*65536+bytes[i+1]*256+bytes[i+2];}
        i+=size;if(type===0x2f){finished=true;break;}
      } else {
        const type=status&0xf0,channel=status&15;
        if(type===0xc0){byte();continue;}
        if(type!==0x80&&type!==0x90)throw Error("Esdeveniment MIDI no compatible");
        const pitch=byte(),velocity=byte(),key=channel*128+pitch;
        if(pitch>127||velocity>127)throw Error("Nota MIDI no vàlida");
        if(type===0x90&&velocity) {
          if(pending.has(key))throw Error("Nota MIDI duplicada");
          pending.set(key,{tick,pitch,velocity,channel});
        } else {
          const note=pending.get(key);if(!note)throw Error("Nota final sense inici");
          pending.delete(key);notes.push({...note,delta:tick-note.tick});
        }
      }
    }
    const seconds=tempo/1e6/division,duration=tick*seconds;
    if(!finished||!notes.length||pending.size||duration<=0)throw Error("MIDI incomplet");
    return {duration,notes:notes.map(n=>({at:n.tick*seconds,duration:n.delta*seconds,pitch:n.pitch,velocity:n.velocity,channel:n.channel})).sort((a,b)=>a.at-b.at)};
  }

  const silent=window.ArcadeClassroom?.current.silent===true;
  let ctx,master,track,button,slider;
  let enabled=false,volume=.25,session=false,paused=false,running=false,waiting=false;
  let offset=0,anchor=0,cursor=0,cycle=0,timer=null,generation=0;
  const voices=new Set();
  try {
    enabled=localStorage.getItem("fq:music")==="true";
    const v=localStorage.getItem("fq:music-volume");
    if(v!==null&&Number.isFinite(+v))volume=Math.max(0,Math.min(1,+v));
  } catch {}
  if(silent){enabled=false;volume=0;}
  function preferences(){
    try{localStorage.setItem("fq:music",String(enabled));localStorage.setItem("fq:music-volume",String(volume));}catch{}
  }
  function ui(){
    if(!button||!slider)return;
    button.textContent="Música: "+(enabled?"ON":"OFF");
    button.setAttribute("aria-pressed",String(enabled));
    slider.value=Math.round(volume*100);
  }
  function silence(remember) {
    ++generation;waiting=false;
    if(running&&remember)offset=Math.max(0,ctx.currentTime-anchor)%track.duration;
    running=false;
    if(timer!==null){clearInterval(timer);timer=null;}
    for(const node of voices){try{node.stop();node.disconnect();}catch{}}
    voices.clear();
    if(!remember)offset=0;
  }
  function fail(){silence(false);enabled=false;ui();}
  function voice(note,when,until) {
    if(until<=when)return;
    const osc=ctx.createOscillator(),gain=ctx.createGain();
    osc.type=note.channel===0?"triangle":"sine";
    osc.frequency.value=440*2**((note.pitch-69)/12);
    const peak=(note.channel===0?.34:.24)*note.velocity/127;
    const attack=Math.min(.018,(until-when)/3),release=Math.min(.055,(until-when)/3);
    gain.gain.setValueAtTime(.0001,when);
    gain.gain.exponentialRampToValueAtTime(peak,when+attack);
    gain.gain.setValueAtTime(peak,until-release);
    gain.gain.exponentialRampToValueAtTime(.0001,until);
    osc.connect(gain);gain.connect(master);
    voices.add(osc);
    osc.onended=()=>{voices.delete(osc);try{osc.disconnect();gain.disconnect();}catch{}};
    osc.start(when);osc.stop(until+.005);
  }
  function pump() {
    if(!running)return;
    try {
      const now=ctx.currentTime,horizon=now+.16;
      // If the tab or audio thread was held up, skip obsolete loop iterations.
      const currentCycle=Math.max(0,Math.floor((now-anchor)/track.duration));
      if(currentCycle>cycle){cycle=currentCycle;cursor=0;}
      for(let guard=0;guard<512;guard++){
        const note=track.notes[cursor],when=anchor+cycle*track.duration+note.at;
        if(when>horizon)break;
        if(when+note.duration>now+.004)voice(note,Math.max(when,now+.004),when+note.duration);
        if(++cursor===track.notes.length){cursor=0;cycle++;}
      }
    }catch{fail();}
  }
  function begin(){
    if(silent||!session||paused||!enabled||!track||running||waiting)return;
    try{
      if(!ctx){
        const Audio=window.AudioContext||window.webkitAudioContext;
        if(!Audio){fail();return;}
        ctx=new Audio();master=ctx.createGain();master.gain.value=volume*.18;master.connect(ctx.destination);
      }
      const version=++generation;waiting=true;
      const ready=()=>{
        if(version!==generation)return;
        waiting=false;
        if(!session||paused||!enabled||ctx.state!=="running")return;
        anchor=ctx.currentTime+.025-offset;cycle=0;cursor=0;running=true;
        pump();if(running)timer=setInterval(pump,40);
      };
      if(ctx.state==="running")ready();else Promise.resolve(ctx.resume()).then(ready).catch(()=>{if(version===generation)fail();});
    }catch{fail();}
  }
  function start(){silence(false);session=true;paused=false;begin();}
  function pause(){if(!session||paused)return;paused=true;silence(true);}
  function resume(){if(!session||!paused)return;paused=false;begin();}
  function stop(){session=false;paused=false;silence(false);}
  function bind(key){
    try{
      const data=window.FQMusicTracks?.[key];
      button=document.getElementById("music");slider=document.getElementById("music-volume");
      if(!data||!button||!slider)return;
      track=decode(data.midi);
      const credit=document.getElementById("music-credit");if(credit)credit.textContent=data.title+" · "+data.composer;
      if(silent){button.disabled=slider.disabled=true;ui();return;}
      if(!(window.AudioContext||window.webkitAudioContext)){button.disabled=slider.disabled=true;enabled=false;ui();return;}
      button.addEventListener("click",()=>{
        enabled=!enabled;preferences();ui();
        if(enabled)begin();else silence(true);
      });
      slider.addEventListener("input",()=>{
        const value=Number(slider.value);
        if(Number.isFinite(value))volume=Math.max(0,Math.min(1,value/100));
        if(master)master.gain.value=volume*.18;
        preferences();
      });
      window.addEventListener("pagehide",stop);
      // Voluntary navigation stops immediately, even before the page is unloaded.
      document.querySelector(".catalog-back")?.addEventListener("click",stop);
      ui();
    }catch{fail();if(button)button.disabled=true;if(slider)slider.disabled=true;}
  }
  // An audio error must never interrupt a game's state or scoring.
  const safe=fn=>(...args)=>{try{return fn(...args);}catch{try{fail();}catch{}}};
  window.FQMusic=Object.freeze({bind:safe(bind),start:safe(start),pause:safe(pause),resume:safe(resume),stop:safe(stop),decode});
})();

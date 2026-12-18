(() => {
  "use strict";
  const $=id=>document.getElementById(id);
  const config=window.ElementPopContent;
  const variant=window.ElementPopVariant||{id:"element-pop",reverse:false};
  const targetLabel=item=>variant.reverse?item.value:item.name;
  const moleLabel=item=>variant.reverse?item.name:item.value;
  const audio=window.FQAudio,input=window.FQTimedInput,music=window.FQMusic;
  const feedback=$("feedback");
  const leds=[...$("errors").querySelectorAll("i")];
  const buttons=Array.from({length:config.slots},(_,index)=>{
    const button=document.createElement("button");
    button.type="button";button.className="hole";
    button.innerHTML='<span class="earth" aria-hidden="true"></span><span class="burrow" aria-hidden="true"></span><span class="mole-window" aria-hidden="true"><span class="mole"><span class="ear left"></span><span class="ear right"></span><span class="face"><span class="nose"></span></span><span class="paw left"></span><span class="paw right"></span><span class="symbol"></span></span></span><span class="key-number" aria-hidden="true">'+(index+1)+'</span><span class="timer" aria-hidden="true"></span>';
    button.setAttribute("aria-label","Forat "+(index+1)+": buit");
    button.setAttribute("aria-disabled","true");
    input.bind(button,()=>select(index));
    $("board").append(button);
    return button;
  });
  const symbolNodes=buttons.map(b=>b.querySelector(".symbol"));
  const renderedIds=buttons.map(()=>null);
  const normalise=s=>s.toLocaleLowerCase("ca").normalize("NFD").replace(/\p{Diacritic}/gu,"");
  function distractor(pool,target){
    const others=pool.filter(e=>e.value!==target.value);
    const similar=others.filter(e=>e.value[0]===target.value[0]||normalise(e.name)[0]===normalise(target.name)[0]);
    const options=engine.level>=2&&similar.length&&Math.random()<0.7?similar:others;
    return options[Math.floor(Math.random()*options.length)];
  }
  function showFeedback(text,kind=""){
    feedback.textContent=text;feedback.className=kind;
  }
  function event({type,item,target,score,level}){
    if(type==="target"){
      $("target-name").textContent=targetLabel(target);
      if(level>0){input.play(audio,"level");showFeedback("+100 · Nivell superat! Nou element: "+targetLabel(target)+".","good");}
      else {input.play(audio,"start");showFeedback(variant.reverse?"Prepara’t: busca el nom de l’element destacat.":"Prepara’t: busca el símbol de l’element destacat.");}
    }else if(type==="hit"){
      input.play(audio,"hit");showFeedback("+100 · "+item.name+" ("+item.value+").","good");
    }else if(type==="wrong"){
      input.play(audio,"wrong");showFeedback("Incorrecte: "+item.value+" correspon a "+item.name.toLocaleLowerCase("ca")+".","bad");
    }else if(type==="miss"){
      input.play(audio,"miss");showFeedback(variant.reverse?"Se t’ha escapat "+item.name.toLocaleLowerCase("ca")+" ("+item.value+").":"Se t’ha escapat "+item.value+" ("+item.name.toLocaleLowerCase("ca")+").","bad");
    }else if(type==="win"||type==="lose"){
      music?.stop();input.play(audio,type);
      window.FQScores.save(variant.id,score);
    }
  }
  const engine=new window.PopEngine(config,{onEvent:event,distractor});
  let frame=0,last=0;
  let previousPhase="";
  function render(){
    $("level").textContent="Nivell "+(engine.level+1)+"/"+config.levels.length;
    $("points").textContent=engine.score+" punts";
    $("progress").value=engine.score-engine.level*config.pointsPerLevel;
    $("error-count").textContent=engine.errors+"/"+config.maxErrors;
    leds.forEach((led,i)=>led.classList.toggle("on",i<engine.errors));
    $("errors").setAttribute("aria-label",engine.errors+" de "+config.maxErrors+" errors consecutius");
    const playing=engine.phase==="play";
    engine.slots.forEach((slot,index)=>{
      const b=buttons[index],id=slot?.id??null,visible=playing&&Boolean(slot);
      b.classList.toggle("active",visible);
      b.setAttribute("aria-disabled",String(!visible));
      if(renderedIds[index]!==id||previousPhase!==engine.phase){
        renderedIds[index]=id;
        symbolNodes[index].textContent=slot?moleLabel(slot.item):"";
        b.setAttribute("aria-label","Forat "+(index+1)+": "+(visible?moleLabel(slot.item):"buit"));
      }
      if(slot)b.style.setProperty("--remaining",Math.max(0,(slot.expiresAt-engine.time)/engine.rules.visible));
      else b.style.setProperty("--remaining",0);
    });
    const running=playing||engine.phase==="ready";
    $("pause").disabled=!running&&engine.phase!=="paused";
    $("pause").textContent=engine.phase==="paused"?"Continua":"Pausa";
    $("overlay").hidden=playing||engine.phase==="ready";
    if(previousPhase!==engine.phase){
      const ended=engine.phase==="won"||engine.phase==="lost";
      if(ended){
        $("message").textContent=engine.phase==="won"?"Partida completada!":"GAME OVER";
        $("details").textContent=(engine.phase==="won"?"Has superat els cinc nivells. ":"Tres errors consecutius. ")+engine.score+" punts.";
        $("start").textContent="Torna a jugar";$("start").hidden=false;
        $("start").focus({preventScroll:true});
      }else if(engine.phase==="paused"){
        $("message").textContent="Partida en pausa";$("details").textContent="Continua quan estiguis a punt.";
        $("start").textContent="Continua";$("start").hidden=false;
      }else if(engine.phase==="idle"){
        $("start").hidden=false;$("start").textContent="Comença";
      }
      previousPhase=engine.phase;
      if(engine.phase==="won")window.FQSession?.complete(variant.id,engine.score);
    }
  }
  function tick(now){
    engine.tick(Math.min(100,Math.max(0,now-last)));last=now;
    render();
    if(engine.phase==="play"||engine.phase==="ready")frame=requestAnimationFrame(tick);
  }
  function run(){
    cancelAnimationFrame(frame);last=performance.now();render();frame=requestAnimationFrame(tick);
  }
  function select(index){
    const id=renderedIds[index];
    if(engine.phase!=="play"||id===null)return;
    engine.select(index,id);render();
    if(engine.phase==="won"||engine.phase==="lost")cancelAnimationFrame(frame);
  }
  function start(){
    audio.unlock();
    if(engine.phase==="paused"){engine.resume();music?.resume();run();return;}
    engine.start();music?.start();$("pause").focus({preventScroll:true});run();
  }
  function togglePause(){
    if(engine.phase==="paused"){engine.resume();music?.resume();run();}
    else if(engine.phase==="play"||engine.phase==="ready"){engine.pause();music?.pause();cancelAnimationFrame(frame);render();}
  }
  function soundUI(){
    $("sound").textContent="Efectes: "+(audio.enabled?"ON":"OFF");
    $("sound").setAttribute("aria-pressed",String(audio.enabled));
    $("volume").value=Math.round(audio.volume*100);
  }
  $("sound").onclick=()=>{audio.configure(!audio.enabled,audio.volume);soundUI();if(audio.enabled)input.play(audio,"start");};
  $("volume").oninput=()=>audio.configure(audio.enabled,Number($("volume").value)/100);
  $("start").onclick=start;$("pause").onclick=togglePause;
  document.addEventListener("keydown",event=>{
    if(event.repeat||event.altKey||event.ctrlKey||event.metaKey||event.target.matches("input")||engine.phase!=="play")return;
    if(/^[1-6]$/.test(event.key)){event.preventDefault();select(Number(event.key)-1);}
  });
  document.addEventListener("visibilitychange",()=>{
    if(document.hidden&&(engine.phase==="play"||engine.phase==="ready"))togglePause();
  });
  music?.bind("mountain");soundUI();render();
;window.FQSession?.bind(variant.id,()=>engine.score);})();

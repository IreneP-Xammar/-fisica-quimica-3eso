(() => {
  "use strict";
  const $=id=>document.getElementById(id);
  const config=window.ConductivityContent, audio=window.FQAudio;
  const engine=new window.ConnectEngine(config);
  const board=$("board"), materials=$("materials"), categories=$("categories"), wires=$("wires");
  const leds=[...$("errors").querySelectorAll("i")];
  const itemButtons=new Map(), categoryButtons=new Map();
  const ns="http://www.w3.org/2000/svg";
  let selected=null, drag=null, hover=null;
  function show(text,kind=""){
    $("feedback").textContent=text;$("feedback").className=kind;
  }
  function port(){const p=document.createElement("span");p.className="port";p.setAttribute("aria-hidden","true");return p;}
  function point(button){
    const p=button.querySelector(".port").getBoundingClientRect(), b=board.getBoundingClientRect();
    return {x:p.left+p.width/2-b.left-board.clientLeft,y:p.top+p.height/2-b.top-board.clientTop};
  }
  function line(a,b,cls){
    const path=document.createElementNS(ns,"path"), dx=Math.max(16,Math.abs(b.x-a.x)*.46);
    path.setAttribute("d","M "+a.x+" "+a.y+" C "+(a.x+dx)+" "+a.y+" "+(b.x-dx)+" "+b.y+" "+b.x+" "+b.y);
    path.setAttribute("class",cls);wires.append(path);
  }
  function draw(){
    wires.replaceChildren();
    wires.setAttribute("viewBox","0 0 "+board.clientWidth+" "+board.clientHeight);
    engine.links.forEach((category,id)=>{
      if(itemButtons.has(id)&&categoryButtons.has(category))line(point(itemButtons.get(id)),point(categoryButtons.get(category)),category);
    });
    if(drag&&selected&&itemButtons.has(selected)){
      const rect=board.getBoundingClientRect();
      line(point(itemButtons.get(selected)),{x:drag.x-rect.left-board.clientLeft,y:drag.y-rect.top-board.clientTop},"pending");
    }
  }
  function selection(){
    itemButtons.forEach((btn,id)=>{
      const active=selected===id&&engine.phase==="play";
      btn.classList.toggle("selected",active);btn.setAttribute("aria-pressed",String(active));
    });
    categoryButtons.forEach((btn,id)=>{
      btn.classList.toggle("ready",Boolean(selected)&&engine.phase==="play");
      btn.classList.toggle("hovered",hover===id&&Boolean(selected));
    });
    draw();
  }
  function select(id){
    if(engine.phase!=="play"||engine.links.has(id))return;
    audio.unlock();selected=id;selection();
  }
  function hud(){
    $("level").textContent="Nivell "+(engine.level+1)+"/"+config.levels.length;
    $("points").textContent=engine.score+" punts";$("progress").value=engine.levelScore;
    $("error-count").textContent=engine.errors+"/"+config.maxErrors;
    $("errors").setAttribute("aria-label",engine.errors+" de "+config.maxErrors+" errors consecutius");
    leds.forEach((led,i)=>led.classList.toggle("on",i<engine.errors));
    $("next").hidden=engine.phase==="won"||engine.phase==="lost";
    $("next").disabled=engine.phase!=="round-complete";
    $("next").textContent=engine.levelScore>=config.pointsPerLevel?"Nivell següent":"Lot següent";
    $("restart").hidden=engine.phase!=="won"&&engine.phase!=="lost";
  }
  function categoryLabel(id){return config.categories.find(c=>c.id===id).label.toLocaleLowerCase("ca");}
  function answer(category){
    if(!selected)return;
    const result=engine.classify(selected,category);
    if(result.kind==="ignored")return;
    if(result.kind==="correct"){
      const btn=itemButtons.get(selected);
      btn.classList.add("connected",category);
      btn.setAttribute("aria-disabled","true");
      btn.setAttribute("aria-label",result.item.name+": connectat a "+categoryLabel(category));
      btn.querySelector(".check").textContent="✓";
      selected=null;audio.play("hit");
      const message="+100 · "+result.item.name+" → "+categoryLabel(category)+"."+(result.item.reason?" "+result.item.reason:"");
      show(message,"good");
      if(engine.phase==="round-complete"){
        show(message+(engine.levelScore>=config.pointsPerLevel?" Nivell superat!":" Lot completat!"),"good");
        if(engine.levelScore>=config.pointsPerLevel)audio.play("level");
      }
    }else{
      audio.play("wrong");
      show("Incorrecte. "+result.item.name+" no pertany a «"+categoryLabel(category)+"». Torna-ho a provar.","bad");
    }
    if(engine.phase==="lost"||engine.phase==="won"){
      window.FQScores.save("conductivity-connect",engine.score);
      if(engine.phase==="won"){audio.play("win");show("Partida completada! "+engine.score+" punts.","good");}
      else {audio.play("lose");show("GAME OVER · Tres errors consecutius. "+engine.score+" punts.","bad");}
      selected=null;
    }
    hud();selection();
    if(engine.phase==="won")window.FQSession?.complete("conductivity-connect",engine.score);
  }
  function destinationAt(x,y){
    const el=document.elementFromPoint(x,y);
    const target=el?.closest("button[data-category]");
    return target&&categories.contains(target)?target.dataset.category:null;
  }
  function dragStart(event,id,btn){
    if(event.button!==0||!event.isPrimary||engine.phase!=="play"||engine.links.has(id))return;
    // Evita el desplaçament accidental en iniciar el gest sobre un material.
    event.preventDefault();select(id);btn.focus({preventScroll:true});
    btn.setPointerCapture(event.pointerId);
    drag={id,pointerId:event.pointerId,x:event.clientX,y:event.clientY,startX:event.clientX,startY:event.clientY,moved:false};
    draw();
  }
  function dragMove(event){
    if(!drag||drag.pointerId!==event.pointerId)return;
    drag.x=event.clientX;drag.y=event.clientY;
    if(Math.hypot(drag.x-drag.startX,drag.y-drag.startY)>6)drag.moved=true;
    hover=destinationAt(drag.x,drag.y);selection();
  }
  function dragEnd(event){
    if(!drag||drag.pointerId!==event.pointerId)return;
    const target=destinationAt(event.clientX,event.clientY), moved=drag.moved;
    drag=null;hover=null;
    if(target&&moved)answer(target);
    else if(moved)selected=null;
    selection();
  }
  function cancelDrag(){
    if(!drag)return;
    drag=null;hover=null;selected=null;selection();
  }
  function makeRound(){
    selected=null;drag=null;hover=null;itemButtons.clear();materials.replaceChildren();
    engine.round.forEach(item=>{
      const btn=document.createElement("button");btn.type="button";btn.className="material";
      btn.setAttribute("aria-pressed","false");
      const label=document.createElement("span");label.textContent=item.name;
      const check=document.createElement("span");check.className="check";check.setAttribute("aria-hidden","true");
      btn.append(label,check,port());btn.setAttribute("aria-label",item.name);
      btn.addEventListener("pointerdown",e=>dragStart(e,item.id,btn));
      btn.addEventListener("pointermove",dragMove);
      btn.addEventListener("pointerup",dragEnd);
      btn.addEventListener("pointercancel",cancelDrag);
      btn.addEventListener("lostpointercapture",cancelDrag);
      // Teclat (Enter/Espai) i activació assistida; el punter selecciona en pointerdown.
      btn.addEventListener("click",e=>{if(e.detail===0)select(item.id);});
      itemButtons.set(item.id,btn);materials.append(btn);
    });
    hud();selection();
  }
  config.categories.forEach(category=>{
    const btn=document.createElement("button");btn.type="button";btn.dataset.category=category.id;
    btn.className="category "+category.id;btn.textContent=category.label;
    btn.append(port());btn.addEventListener("click",()=>answer(category.id));
    categoryButtons.set(category.id,btn);categories.append(btn);
  });
  document.addEventListener("keydown",event=>{
    if(event.key==="Escape"){drag=null;hover=null;selected=null;selection();}
  });
  $("next").onclick=()=>{
    if(!engine.next())return;makeRound();show("Connecta cada material amb la seva categoria.");
    itemButtons.values().next().value?.focus({preventScroll:true});
  };
  $("restart").onclick=()=>{
    engine.reset();audio.unlock();makeRound();show("Connecta cada material amb la seva categoria.");
    itemButtons.values().next().value?.focus({preventScroll:true});
  };
  function soundUI(){
    $("sound").textContent="So: "+(audio.enabled?"ON":"OFF");
    $("sound").setAttribute("aria-pressed",String(audio.enabled));$("volume").value=Math.round(audio.volume*100);
  }
  $("sound").onclick=()=>{audio.configure(!audio.enabled,audio.volume);soundUI();if(audio.enabled)audio.play("start");};
  $("volume").oninput=()=>audio.configure(audio.enabled,Number($("volume").value)/100);
  window.addEventListener("resize",draw);
  if(window.ResizeObserver)new ResizeObserver(draw).observe(board);
  soundUI();makeRound();
;window.FQSession?.bind("conductivity-connect",()=>engine.score);})();

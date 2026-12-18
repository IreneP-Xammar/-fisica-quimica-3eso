// Panell genèric: les opcions deriven del catàleg; no hi ha una llista duplicada.
(() => {
  "use strict";
  const games = window.FQ_GAMES;
  const classroom = window.ArcadeClassroom;
  const names = {fisica:"Física",quimica:"Química",biologia:"Biologia",geologia:"Geologia",tecnologia:"Tecnologia"};
  const $ = id => document.getElementById(id);
  const science = $("discipline"), course = $("teacher-course"), silent = $("silent");
  const list = $("teacher-games"), copy = $("copy"), preview = $("preview"), share = $("share-url");
  const radios = [...document.querySelectorAll('input[name="selection"]')];
  let manual = false, picked = new Set();
  const options = (el,values,label) => {
    for (const value of [...new Set(values)].sort((a,b)=>a.localeCompare(b,"ca"))) el.add(new Option(label(value),value));
  };
  options(science,games.map(g=>g.category),v=>names[v]||v);
  options(course,games.map(g=>g.course),v=>v);
  function config(ids = null) {
    return {active:true,category:science.value||null,course:course.value||null,silent:silent.checked,ids};
  }
  function matching() { return classroom.selectGames(games,config()); }
  function selected() {
    return manual ? matching().filter(g=>picked.has(g.id)) : matching();
  }
  function updateLink() {
    const visible = selected(), n = visible.length;
    const summary = n===1?"1 minijoc seleccionat":n+" minijocs seleccionats";
    $("game-count").textContent=manual?n+" de "+matching().length+" minijocs seleccionats":summary;
    $("summary").textContent=summary+(silent.checked?" · Sense àudio":" · Àudio opcional");
    $("copy-status").textContent="";
    share.value=n?classroom.link("index.html",config(manual?visible.map(g=>g.id):null)):"";
    copy.disabled=!n;
    if(n){preview.href=share.value;preview.removeAttribute("aria-disabled");}
    else{preview.removeAttribute("href");preview.setAttribute("aria-disabled","true");$("copy-status").textContent="Selecciona almenys un joc.";}
  }
  function render() {
    $("selection-actions").hidden=!manual;
    list.replaceChildren();
    for(const g of matching()){
      const card=document.createElement(manual?"label":"div");
      card.className="teacher-game "+g.category;
      if(manual){
        const check=document.createElement("input");check.type="checkbox";check.checked=picked.has(g.id);
        check.addEventListener("change",()=>{if(check.checked)picked.add(g.id);else picked.delete(g.id);updateLink();});
        card.append(check);
      }
      if(g.thumbnail){const img=document.createElement("img");img.src=g.thumbnail;img.alt="";img.width=70;img.height=40;img.loading="lazy";card.append(img);}
      const text=document.createElement("span"),title=document.createElement("strong"),meta=document.createElement("small");
      title.textContent=g.title;meta.textContent=(names[g.category]||g.category)+" · "+g.course;
      text.append(title,meta);card.append(text);list.append(card);
    }
    if(!matching().length){const p=document.createElement("p");p.textContent="No hi ha jocs amb aquests filtres.";list.append(p);}
    updateLink();
  }
  science.addEventListener("change",render);course.addEventListener("change",render);
  silent.addEventListener("change",updateLink);
  radios.forEach(r=>r.addEventListener("change",()=>{
    if(!r.checked)return;
    manual=r.value==="manual";render();
  }));
  $("select-all").addEventListener("click",()=>{matching().forEach(g=>picked.add(g.id));render();});
  $("clear-all").addEventListener("click",()=>{matching().forEach(g=>picked.delete(g.id));render();});
  copy.addEventListener("click",async()=>{
    if(!share.value)return;
    try{await navigator.clipboard.writeText(share.value);$("copy-status").textContent="Enllaç copiat!";}
    catch{share.focus();share.select();$("copy-status").textContent="Copia l’enllaç seleccionat amb Ctrl+C o ⌘C.";}
  });
  render();
})();

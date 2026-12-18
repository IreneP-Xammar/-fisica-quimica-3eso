// Final de partida i sortida voluntària compartits per tots els jocs.
(() => {
  "use strict";
  let active=null, dialog=null;
  const format=new Intl.NumberFormat("ca-ES");
  function save() {
    if(!active)return;
    const score=active.getScore();
    if(Number.isFinite(score)&&score>0)window.FQScores.save(active.id,score);
  }
  function bind(id,getScore) {
    const back=document.querySelector(".catalog-back");
    if(!back)return;
    if(window.ArcadeClassroom?.current.active)back.href=window.ArcadeClassroom.link(back.href);
    active={id,getScore,back};
    back.addEventListener("click",save);
    back.addEventListener("auxclick",event=>{if(event.button===1)save();});
  }
  function el(tag,cls,content) {
    const node=document.createElement(tag);
    if(cls)node.className=cls;
    if(content!==undefined)node.textContent=content;
    return node;
  }
  function complete(id,score) {
    if(!active||active.id!==id||dialog)return;
    dialog=el("dialog","sa-finish");
    dialog.setAttribute("aria-labelledby","sa-finish-title");
    dialog.setAttribute("aria-describedby","sa-finish-description");
    const close=el("button","sa-finish-close","×");
    close.type="button";close.setAttribute("aria-label","Tanca i torna al menú principal");
    const seal=el("span","sa-finish-seal","✓");
    seal.setAttribute("aria-hidden","true");
    const title=el("h2","","Enhorabona!");
    title.id="sa-finish-title";
    const description=el("p","","Has superat tots els nivells.");
    description.id="sa-finish-description";
    const result=el("p","sa-finish-score",format.format(score)+" punts");
    const menu=el("button","sa-finish-menu","Menú principal");
    menu.type="button";menu.setAttribute("autofocus","");
    dialog.append(close,seal,title,description,result,menu);
    const leave=()=>{save();window.location.assign(active.back.href);};
    dialog.addEventListener("close",leave,{once:true});
    close.addEventListener("click",()=>dialog.close());
    menu.addEventListener("click",()=>dialog.close());
    document.body.append(dialog);
    dialog.showModal();
  }
  window.FQSession=Object.freeze({bind,complete});
})();

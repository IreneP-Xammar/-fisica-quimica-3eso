// Controls de temps real: registra el gest quan comença, no quan s'allibera.
// Manté l'activació nativa amb teclat i tecnologia d'assistència.
(function(root){
  "use strict";
  function bind(button,activate){
    const pointer=typeof root.PointerEvent==="function";
    if(pointer)button.addEventListener("pointerdown",event=>{
      if(event.button===0&&event.isPrimary!==false)activate();
    });
    button.addEventListener("click",event=>{
      // El clic derivat del gest de punter ja s'ha registrat en pointerdown.
      // Un clic de teclat/assistit té detail=0 i no té pointerType.
      if(!pointer||((event?.detail??0)===0&&!event?.pointerType))activate();
    });
  }
  function overlapsBand(center,height,fieldHeight,top,bottom){
    if(!(fieldHeight>0))return false;
    const half=height/fieldHeight*50;
    return center+half>=top&&center-half<=bottom;
  }
  function play(audio,name){
    // L'àudio és opcional: un error del dispositiu no pot impedir puntuar.
    try{audio.play(name);}catch{}
  }
  root.FQTimedInput={bind,overlapsBand,play};
  if(typeof module!=="undefined"&&module.exports)module.exports=root.FQTimedInput;
})(typeof window!=="undefined"?window:globalThis);

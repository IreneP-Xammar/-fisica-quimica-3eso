// Motor de dianes emergents: independent del DOM, dels sons i del contingut científic.
// L'adaptador aporta els ítems {value,name}, els paràmetres i la selecció de distractors.
(function(root) {
  "use strict";
  class PopEngine {
    constructor(config, {random=Math.random, onEvent=()=>{}, distractor}={}) {
      this.config=config;
      this.random=random;
      this.onEvent=onEvent;
      this.distractor=distractor || ((pool,target)=>this.pick(pool.filter(item=>item!==target)));
      this.reset();
    }
    reset() {
      this.score=0; this.errors=0; this.level=0; this.time=0;
      this.phase="idle"; this.target=null; this.bag=[];
      this.slots=Array(this.config.slots).fill(null); this.serial=0;
      this.usedTargets=new Set();
    }
    pick(items) {return items[Math.floor(this.random()*items.length)];}
    shuffle(items) {
      for(let i=items.length-1;i>0;i--) {
        const j=Math.floor(this.random()*(i+1));
        [items[i],items[j]]=[items[j],items[i]];
      }
      return items;
    }
    get rules(){return this.config.levels[this.level];}
    get maxScore(){return this.config.pointsPerLevel*this.config.levels.length;}
    pool(){return this.config.items.slice(0,this.rules.pool);}
    emit(type, item){this.onEvent({type,item,target:this.target,score:this.score,level:this.level,errors:this.errors});}
    start(){this.reset();this.newTarget();}
    newTarget(){
      const pool=this.pool(), available=pool.filter(x=>!this.usedTargets.has(x.value));
      this.target=this.pick(available.length?available:pool);
      this.usedTargets.add(this.target.value);
      this.slots.fill(null); this.bag=[];
      this.phase="ready"; this.readyUntil=this.time+this.config.readyMs;
      this.nextAt=this.readyUntil; this.first=true;
      this.emit("target");
    }
    refill(){
      this.bag=this.shuffle(Array.from({length:this.config.bagSize},(_,i)=>i<this.rules.correct));
      // El primer talp de cada nivell és correcte; l'ordre restant continua sent aleatori.
      if(this.first && !this.bag[0]){
        const index=this.bag.indexOf(true);
        if(index!==-1)[this.bag[0],this.bag[index]]=[this.bag[index],this.bag[0]];
      }
      this.first=false;
    }
    spawn(){
      const free=this.slots.map((slot,i)=>slot===null?i:-1).filter(i=>i>=0);
      if(!free.length)return;
      if(!this.bag.length)this.refill();
      const correct=this.bag.shift(), item=correct?this.target:this.distractor(this.pool(),this.target);
      const index=this.pick(free);
      this.slots[index]={id:++this.serial,item,correct,expiresAt:this.time+this.rules.visible};
    }
    finish(won){
      this.phase=won?"won":"lost";this.slots.fill(null);this.emit(won?"win":"lose");
    }
    fail(type,item){
      this.errors++;
      this.emit(type,item);
      if(this.errors>=this.config.maxErrors)this.finish(false);
    }
    select(index,expectedId){
      if(this.phase!=="play")return;
      const slot=this.slots[index];
      if(!slot||(expectedId!==undefined&&slot.id!==expectedId))return;
      this.slots[index]=null;
      if(!slot.correct){this.fail("wrong",slot.item);return;}
      this.errors=0;this.score+=this.config.pointsPerHit;this.emit("hit",slot.item);
      if(this.score>=this.maxScore){this.finish(true);return;}
      const next=Math.floor(this.score/this.config.pointsPerLevel);
      if(next>this.level){this.level=next;this.newTarget();}
    }
    tick(dt){
      if(this.phase!=="play"&&this.phase!=="ready")return;
      this.time+=Math.max(0,dt);
      if(this.phase==="ready"){
        if(this.time<this.readyUntil)return;
        this.phase="play";
      }
      // Processa caducitats en ordre cronològic; ignorar distractors no penalitza.
      const expired=this.slots.map((slot,index)=>({slot,index}))
        .filter(x=>x.slot&&x.slot.expiresAt<=this.time).sort((a,b)=>a.slot.expiresAt-b.slot.expiresAt);
      for(const {slot,index} of expired){
        this.slots[index]=null;
        if(slot.correct)this.fail("miss",slot.item);
        if(this.phase!=="play")return;
      }
      if(this.time>=this.nextAt){this.spawn();this.nextAt=this.time+this.rules.spawn;}
    }
    pause(){
      if(this.phase!=="play"&&this.phase!=="ready")return;
      this.previous=this.phase;this.phase="paused";
    }
    resume(){if(this.phase==="paused")this.phase=this.previous;}
  }
  root.PopEngine=PopEngine;
  if(typeof module!=="undefined"&&module.exports)module.exports=PopEngine;
})(typeof window!=="undefined"?window:globalThis);

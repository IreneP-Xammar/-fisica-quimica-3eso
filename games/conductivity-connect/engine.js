// Motor reutilitzable de connexió d'ítems a categories (molts-a-un).
// Independent del DOM, el contingut científic i la representació.
(function(root){
  "use strict";
  class ConnectEngine {
    constructor(config,{random=Math.random}={}){
      this.config=config;this.random=random;this.reset();
    }
    reset(){
      this.score=0;this.errors=0;this.level=0;this.phase="play";
      this.seen=new Set();this.round=[];this.links=new Map();this.newRound();
    }
    get maxScore(){return this.config.levels.length*this.config.pointsPerLevel;}
    get levelScore(){return this.score-this.level*this.config.pointsPerLevel;}
    shuffle(values){
      const a=[...values];for(let i=a.length-1;i>0;i--){
        const j=Math.floor(this.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];
      }return a;
    }
    newRound(){
      const cfg=this.config, rule=cfg.levels[this.level];
      const size=Math.min(rule.size,(cfg.pointsPerLevel-this.levelScore)/cfg.pointsPerHit);
      const pool=cfg.items.filter(item=>item.minLevel<=this.level+1);
      const categories=cfg.categories.map(c=>c.id);
      // Reparteix els ítems entre categories, sense repeticions dins del nivell
      // si el banc ho permet. La mida del darrer lot s'ajusta al llindar.
      const offset=Math.floor(this.random()*categories.length);
      const required=new Set(rule.required||[]);
      const selected=[];
      categories.forEach((category,index)=>{
        const count=Math.floor(size/categories.length)+(((index-offset+categories.length)%categories.length)<size%categories.length?1:0);
        const candidates=pool.filter(x=>x.category===category);
        const fresh=this.shuffle(candidates.filter(x=>!this.seen.has(x.id)));
        const priority=fresh.filter(x=>required.has(x.id));
        const recent=this.shuffle(candidates.filter(x=>this.seen.has(x.id)));
        const newItems=fresh.filter(x=>!required.has(x.id)&&x.minLevel===this.level+1);
        const olderItems=fresh.filter(x=>!required.has(x.id)&&x.minLevel!==this.level+1);
        const ordered=[...priority,...newItems,...olderItems,...recent];
        if(ordered.length<count)throw new Error("Banc insuficient: "+category);
        selected.push(...ordered.slice(0,count));
      });
      this.round=this.shuffle(selected);
      this.round.forEach(item=>this.seen.add(item.id));
      this.links=new Map();this.phase="play";
    }
    classify(id,category){
      if(this.phase!=="play"||this.links.has(id)||!this.config.categories.some(c=>c.id===category))return {kind:"ignored"};
      const item=this.round.find(x=>x.id===id);if(!item)return {kind:"ignored"};
      if(item.category!==category){
        this.errors++;
        if(this.errors>=this.config.maxErrors)this.phase="lost";
        return {kind:"wrong",item,category};
      }
      this.errors=0;this.score+=this.config.pointsPerHit;this.links.set(id,category);
      if(this.score>=this.maxScore)this.phase="won";
      else if(this.links.size===this.round.length)this.phase="round-complete";
      return {kind:"correct",item,category};
    }
    next(){
      if(this.phase!=="round-complete")return false;
      if(this.levelScore>=this.config.pointsPerLevel){this.level++;this.seen=new Set();}
      this.newRound();return true;
    }
  }
  root.ConnectEngine=ConnectEngine;
  if(typeof module!=="undefined"&&module.exports)module.exports=ConnectEngine;
})(typeof window!=="undefined"?window:globalThis);

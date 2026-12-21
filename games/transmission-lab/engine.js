// Motor pur de Transmission Lab: càlcul sense dependències DOM.
(() => {"use strict";
const sizes=[10,20,30,40,50,60,80], types=["gear","belt","chain"];
const label={gear:"Engranatges",belt:"Politges i corretja",chain:"Pinyons i cadena"};
const round=x=>Math.round(x*100)/100;
function output(stage,driver){return driver*stage.a/stage.b;}
function calculate(p){let speed=p.input;for(const stage of p.stages)speed=output(stage,speed);return round(speed);}
function ratio(p){return round(calculate(p)/p.input);}
function make(level=0,mode="mixed",random=Math.random){
 const type=mode==="mixed"?types[Math.floor(random()*types.length)]:mode;
 const n=level<2?2:level===2?3:4;
 const stages=n===4?[{a:20,b:40},{a:30,b:60}]:n===3?[{a:20,b:40},{a:40,b:30}]:[{a:20,b:40}];
 // En trens simples, la roda intermèdia no altera el quocient global; en els compostos, sí.
 if(n===3){stages[0].b=30;stages[1].a=30;}
 const a=sizes[Math.floor(random()*sizes.length)],b=sizes[Math.floor(random()*sizes.length)];
 stages[0].a=a;stages[stages.length-1].b=b;
 if(n===4){stages[0].b=sizes[Math.floor(random()*sizes.length)];stages[1].a=sizes[Math.floor(random()*sizes.length)];}
 const variable=n===4?{stage:Math.floor(random()*2),field:random()<.5?"a":"b"}:{stage:0,field:"b"};
 // Si hi ha tres rodes, l'última conduïda és la que es substitueix, no la roda intermèdia.
 if(n===3)variable.stage=1;
 const pool=[...sizes];for(let i=pool.length-1;i>0;i--){const j=Math.floor(random()*(i+1));[pool[i],pool[j]]=[pool[j],pool[i]];}const choices=pool.slice(0,4);
 const solution=choices[Math.floor(random()*4)];
 if(n===3){stages[1].b=solution;}else stages[variable.stage][variable.field]=solution;
 const input=[120,180,240,300,360,400,480,600][Math.floor(random()*8)];
 let p={level,type,n,stages,input,variable,choices,solution};
 return {...p,target:level===2||level===4&&random()<.5?{kind:"ratio",value:ratio(p)}:{kind:"speed",value:calculate(p)}};
}
function replace(p,value){const stages=p.stages.map(s=>({...s}));const {stage,field}=p.variable;stages[stage][field]=value;if(p.n===3)stages[1].a=stages[0].b;return {...p,stages};}
function correct(p,value){const check=replace(p,value);const goal=p.target.kind==="ratio"?ratio(check):calculate(check);return Math.abs(goal-p.target.value)<.001;}
window.TransmissionEngine=Object.freeze({sizes,types,label,calculate,ratio,make,replace,correct});
})();
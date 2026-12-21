(() => {"use strict";
const E=window.TransmissionEngine,$=id=>document.getElementById(id);
let level=0,levelScore=0,score=0,errors=0,mode="mixed",puzzle=null,selected=null,phase="play",spin=false;
const fmt=x=>new Intl.NumberFormat("ca-ES",{maximumFractionDigits:2}).format(x);
const NS="http://www.w3.org/2000/svg";
function element(tag,attrs={},text){const n=document.createElementNS(NS,tag);Object.entries(attrs).forEach(([k,v])=>n.setAttribute(k,String(v)));if(text!==undefined)n.textContent=text;return n;}
function append(root,tag,attrs,text){const n=element(tag,attrs,text);root.append(n);return n;}
function wheel(root,x,y,r,teeth,system,dir=1,rate=1,highlight=false){
 const group=append(root,"g",{transform:`translate(${x} ${y})`});
 if(spin&&phase==="play"){const anim=append(group,"animateTransform",{attributeName:"transform",type:"rotate",additive:"sum",from:"0",to:dir*360,dur:`${Math.max(.5,5/rate)}s`,repeatCount:"indefinite"});}
 const teethCount=system==="gear"?Math.min(50,Math.round(teeth/2)):Math.min(24,Math.round(teeth/3));
 if(system!=="belt"){
  for(let i=0;i<teethCount;i++){const a=i*360/teethCount;append(group,"rect",{x:-5,y:-r-6,width:10,height:13,rx:2,transform:`rotate(${a})`,fill:highlight?"#EF806C":"#F4CD69",stroke:"#29334E","stroke-width":1});}
 }
 append(group,"circle",{r,fill:highlight?"#F5AD9D":"#85B9DF",stroke:"#29334E","stroke-width":3});
 append(group,"circle",{r:r*.73,fill:"none",stroke:"#FDFBF7","stroke-width":3});
 for(let a=0;a<4;a++){const rad=a*Math.PI/2;append(group,"circle",{cx:Math.cos(rad)*r*.45,cy:Math.sin(rad)*r*.45,r:Math.max(3,r*.09),fill:"#6555BE"});}
 append(group,"circle",{r:8,fill:"#FAF6EE",stroke:"#29334E","stroke-width":2});
 return group;
}
function draw(){
 const svg=$("machine");svg.replaceChildren();
 const current=selected===null?puzzle:E.replace(puzzle,selected);
 const n=puzzle.n;const xs=n===2?[220,465]:n===3?[132,345,558]:[110,265,430,585];const ys=n===4?[138,138,138,138]:Array(n).fill(138);
 const wheels=n===2?[current.stages[0].a,current.stages[0].b]:n===3?[current.stages[0].a,current.stages[0].b,current.stages[1].b]:[current.stages[0].a,current.stages[0].b,current.stages[1].a,current.stages[1].b];
 const variableIndex=n===2?(current.variable.field==="a"?0:1):n===3?2:current.variable.stage*2+(current.variable.field==="a"?0:1);
 const max=Math.max(...wheels);
 const radii=wheels.map(z=>24+z/max*30);
 const c=append(svg,"g");
 append(c,"rect",{x:8,y:15,width:684,height:235,rx:18,fill:"#EAF3FA",stroke:"#C9DFEF"});
 // La representació és esquemàtica; els eixos no estan a escala.
 function link(i,j){const x1=xs[i],x2=xs[j],r1=radii[i],r2=radii[j],y=ys[i];if(puzzle.type==="gear")return;
  const upper=append(c,"path",{d:`M ${x1} ${y-r1} L ${x2} ${y-r2} A ${r2} ${r2} 0 0 1 ${x2} ${y+r2} L ${x1} ${y+r1} A ${r1} ${r1} 0 0 1 ${x1} ${y-r1}`,fill:"none",stroke:puzzle.type==="chain"?"#29334E":"#6555BE","stroke-width":puzzle.type==="chain"?7:5,"stroke-dasharray":puzzle.type==="chain"?"5 5":"none"});}
 if(n===4){link(0,1);link(2,3);}else if(n===3&&puzzle.type!=="gear"){link(0,1);link(1,2);}else link(0,1);
 let rates=[current.input];for(const s of current.stages)rates.push(rates.at(-1)*s.a/s.b);
 const speed=n===4?[rates[0],rates[1],rates[1],rates[2]]:n===3?[rates[0],rates[1],rates[2]]:[rates[0],rates[1]];
 wheels.forEach((v,i)=>{const dir=puzzle.type==="gear"&&i%2===1?-1:1;wheel(c,xs[i],ys[i],radii[i],v,puzzle.type,dir,speed[i]/100,i===variableIndex);append(c,"text",{x:xs[i],y:214,"text-anchor":"middle","font-size":13,"font-weight":800,fill:"#29334E"},`R${i+1}: ${v} ${puzzle.type==="belt"?"mm":"dents"}`);});
 svg.setAttribute("aria-label",`Transmissió de ${n} rodes. ${wheels.map((w,i)=>`Roda ${i+1}: ${w} ${puzzle.type==="belt"?"mil·límetres":"dents"}`).join("; ")}. Roda ressaltada: ${variableIndex+1}.`);
}
function makePuzzle(){puzzle=E.make(level,mode);selected=null;phase="play";spin=false;show("Tria una peça i comprova si compleix l'encàrrec.");render();}
function show(msg,kind=""){$("feedback").textContent=msg;$("feedback").className=kind;}
function render(){
 $("level").textContent=`Nivell ${level+1}/5`;$("progress").value=levelScore;$("points").textContent=score+" punts";$("errors").textContent=errors+"/3";$("system-label").textContent=E.label[puzzle.type];
 const unit=puzzle.type==="belt"?"mm de diàmetre":"dents";const goal=puzzle.target.kind==="ratio"?`una relació de transmissió i = ${fmt(puzzle.target.value)}`:`una velocitat final de ${fmt(puzzle.target.value)} rpm`;
 $("mission").textContent=`Entrada: ${puzzle.input} rpm. Substitueix la roda ressaltada (${unit}) per aconseguir ${goal}.`;
 const opts=$("options");opts.replaceChildren();puzzle.choices.slice().sort((a,b)=>a-b).forEach(v=>{const b=document.createElement("button");b.type="button";b.className="part";b.textContent=`${v} ${unit}`;b.setAttribute("aria-pressed",String(v===selected));b.disabled=phase!=="play";b.onclick=()=>{selected=v;spin=false;draw();renderSelection();opts.querySelectorAll("button").forEach(k=>k.setAttribute("aria-pressed",String(k===b)));};opts.append(b);});
 $("next").disabled=phase!=="correct";$("test").disabled=phase!=="play";$("restart").hidden=phase!=="lost";renderSelection();draw();
}
function renderSelection(){$("selection").textContent=selected===null?"Cap peça seleccionada":`Peça seleccionada: ${selected} ${puzzle.type==="belt"?"mm":"dents"}`;}
$("test").onclick=()=>{if(selected===null){show("Abans has de seleccionar una peça.","bad");return;}spin=true;
 const candidate=E.replace(puzzle,selected),actual=E.calculate(candidate),r=E.ratio(candidate),ok=E.correct(puzzle,selected);
 $("readout").textContent=`Sortida: ${fmt(actual)} rpm · Relació i = ${fmt(r)}`;
 if(ok){score+=100;levelScore+=100;errors=0;phase="correct";window.FQScores?.save("transmission-lab",score);show(`Molt bé! +100 punts. Sortida: ${fmt(actual)} rpm, relació i = ${fmt(r)}. ${levelScore>=1000?"Nivell superat!":"Continua amb un altre repte."}`,"good");}
 else{errors++;show(`Encara no. Has obtingut ${fmt(actual)} rpm (i = ${fmt(r)}). Revisa la mida de la roda que has triat.`,"bad");if(errors>=3){phase="lost";window.FQScores?.save("transmission-lab",score);show(`GAME OVER · Tres errors consecutius. ${score} punts. Torna a jugar quan vulguis.`,"bad");}}
 render();
};
$("next").onclick=()=>{if(phase!=="correct")return;if(levelScore>=1000){level++;levelScore=0;}if(level>=5){window.FQScores?.save("transmission-lab",score);window.FQSession?.complete("transmission-lab",score);return;}makePuzzle();$("readout").textContent="Selecciona una peça i prova el mecanisme.";};
$("restart").onclick=()=>{level=0;levelScore=0;score=0;errors=0;makePuzzle();$("readout").textContent="Selecciona una peça i prova el mecanisme.";};
window.FQSession?.bind("transmission-lab",()=>score);
makePuzzle();
})();
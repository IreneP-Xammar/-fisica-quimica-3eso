"use strict";
const machines=[
["magnet","🧲","Electroimant","Magnetisme"],
["filter","▧","Autofilt","Filtració"],
["sieve","▦","Turbogarbell","Garbellament"],
["decant","◒","Autodecantador","Decantació"],
["distill","♨","Autodestil·lador","Destil·lació"],
["crystal","◇","Cristal·litzador","Cristal·lització"]
];
// [mescla, objectiu, màquina, classificació, explicació, icona]
const cases=[
["Ferro, sorra i plàstic","Ferro","magnet","heterogènia","El ferro és ferromagnètic i l'imant l'atrau.","🔩"],
["Aigua i sorra en suspensió","Sorra","filter","heterogènia","El filtre reté les partícules de sorra i deixa passar l'aigua.","💧"],
["Sorra fina i grava grossa","Grava","sieve","heterogènia","El garbell reté la grava i deixa passar la sorra fina.","🪨"],
["Aigua i oli en dues capes","Oli","decant","heterogènia","Els líquids són immiscibles i formen capes de densitats diferents.","💧"],
["Aigua amb sal dissolta","Aigua","distill","homogènia","L'aigua es vaporitza i es recupera per condensació; la sal queda al recipient.","🧂"],
["Aigua amb sal dissolta","Cristalls de sal","crystal","homogènia","En concentrar la dissolució, la sal pot formar cristalls.","🧂"],
["Llimadures de ferro i serradures","Ferro","magnet","heterogènia","L'imant atrau el ferro però no la fusta.","🔩"],
["Aigua amb fragments de paper en suspensió","Paper","filter","heterogènia","Un filtre adequat reté els fragments sòlids.","📄"],
["Bocins grans de vidre i sorra fina","Vidre","sieve","heterogènia","Una malla adequada separa els sòlids per mida.","🪨"],
["Aigua i oli en dues capes","Aigua","decant","heterogènia","La decantació permet recollir la capa inferior d'aigua.","💧"],
["Aigua amb sucre dissolt","Aigua","distill","homogènia","El vapor d'aigua es condensa i el sucre no es destil·la en aquestes condicions.","💧"],
["Dissolució aquosa saturada de sucre","Cristalls de sucre","crystal","homogènia","La cristal·lització permet recuperar el solut sòlid.","◇"],
["Claus de ferro i taps de suro","Claus de ferro","magnet","heterogènia","El ferro és atret per l'imant i el suro no.","🔩"],
["Aigua amb pols de guix insoluble en suspensió","Pols de guix","filter","heterogènia","Un filtre adequat reté el sòlid suspès.","💧"],
["Peces grans de plàstic i granets petits de plàstic","Peces grans","sieve","heterogènia","La diferència de mida permet separar els sòlids amb un garbell.","📦"]
];
const $=id=>document.getElementById(id);
let queue=[],index=0,score=0,locked=false;
function shuffle(a){for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
function start(){queue=shuffle([...cases]);index=0;score=0;$("restart").hidden=true;$("tools").hidden=false;show();}
function show(){locked=false;const c=queue[index];$("progress").textContent="Lot "+(index+1)+" / "+queue.length;$("points").textContent=score+" punts";$("target").textContent="Recupera: "+c[1];$("mixture").textContent="Mescla: "+c[0];$("feedback").textContent="";$("next").hidden=true;$("cargo").textContent=c[5];$("cargo").className="cargo";void $("cargo").offsetWidth;$("cargo").classList.add("arrive");for(const b of $("tools").children){b.disabled=false;b.classList.remove("correct","wrong");}}
function answer(id){if(locked)return;locked=true;const c=queue[index];const ok=id===c[2];if(ok)score+=100;$("points").textContent=score+" punts";for(const b of $("tools").children){b.disabled=true;if(b.dataset.id===c[2])b.classList.add("correct");else if(b.dataset.id===id)b.classList.add("wrong");}const name=machines.find(m=>m[0]===c[2])[2];$("feedback").textContent=(ok?"Correcte! +100 punts. ":"La màquina prevista és "+name+". ")+c[4]+" És una mescla "+c[3]+".";$("next").textContent=index===queue.length-1?"Veure resultat":"Lot següent →";$("next").hidden=false;$("next").focus();}
function finish(){$("tools").hidden=true;$("next").hidden=true;$("target").textContent="Torn completat!";$("mixture").textContent="Has encertat "+score/100+" de "+queue.length+" lots.";const saved=window.FQScores.save("recycle-factory",score);$("feedback").textContent=saved?"Puntuació final: "+score+" punts. Rècord local actualitzat si l'has superat.":"Puntuació final: "+score+" punts. No s'ha pogut desar el rècord local.";$("restart").hidden=false;$("restart").focus();}
for(const [id,icon,name,method] of machines){const b=document.createElement("button");b.type="button";b.dataset.id=id;const s=document.createElement("span");s.textContent=icon;s.setAttribute("aria-hidden","true");const label=document.createElement("strong");label.textContent=name;const sub=document.createElement("small");sub.textContent=method;b.append(s,label,sub);b.addEventListener("click",()=>answer(id));$("tools").append(b);}
$("next").addEventListener("click",()=>{index++;if(index===queue.length)finish();else{show();$("tools").firstElementChild.focus();}});$("restart").addEventListener("click",()=>{start();$("tools").firstElementChild.focus();});start();
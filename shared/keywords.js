(()=>{"use strict";
const rules={
"recycle-factory":{"target":/^Recupera:\s*(.+)$/u,"feedback":/\b(ferro|filtració|destil·lació|decantació|garbellament|cristal·lització|imantació|homogènia|heterogènia|solut|dissolvent)\b/giu},
"element-beat":{"feedback":/(?:\+100 · |Perdut: )(.+)/u},
"element-beat-redux":{"feedback":/(?:\+100 · |Perdut: )(.+)/u},
"density-lab":{"question":/(flotarà|s’enfonsarà|quedarà en equilibri|objecte)/giu,"feedback":/(densitat[s]?|massa|volum|g\/cm³|flota|s’enfonsa|equilibri)/giu},
"atom-builder":{"name":/.+/u,"data":/([+−-]?\d+)/gu,"feedback":/(protons?|neutrons?|electrons?|càrrega|nombre màssic|nombre atòmic)/giu},
"atom-builder-redux":{"name":/.+/u,"data":/([+−-]?\d+)/gu,"feedback":/(electrons?|orbitals?|subnivells?|Pauli|Hund)/giu},
"formula-factory":{"name":/.+/u,"system":/(de Stock|Prefixos multiplicadors)/giu,"feedback":/(subíndexs?|elements?|oxidació|càrrega|fórmula)/giu},
"formula-factory-redux":{"formula":/.+/u,"system":/(de Stock|Prefixos multiplicadors)/giu,"feedback":/(?:Correcte!|Resposta correcta:|La resposta correcta és)\s*(.+)/iu},
"formula-builder":{"formula":/.+/u,"system":/(de Stock|sistemàtica)/giu,"feedback":/(prefixos?|subíndexs?|nombre d’oxidació|ordre|nom correcte)/giu},
"molecule-detective":{"mission":/(?:molècules d[e’']?\s*|substàncies\s+)(.+?)(?:\.$|$)/iu,"feedback":/(substàncies? simples?|substàncies? compostes?|molècules?)/giu},
"cell-builder":{"mission":/(animal|vegetal|bacteriana(?: \(procariota\))?)/giu,"prompt":/(proteïnes|lípids|ADN|ATP|respiració cel·lular|fotosíntesi|turgència|cromosoma bacterià|entrada i la sortida)/giu,"feedback":/(membrana plasmàtica|citoplasma|ribosomes|nucli|mitocondris|reticle endoplasmàtic|aparell de Golgi|lisosomes|paret cel·lular|cloroplasts|vacúol central|nucleoide|perímetre)/giu},
"cell-builder-redux":{"mission":/(animal|vegetal|bacteriana(?: \(procariota\))?)/giu,"feedback":/(membrana plasmàtica|citoplasma|ribosomes|nucli|mitocondris|reticle endoplasmàtic|aparell de Golgi|lisosomes|paret cel·lular|cloroplasts|vacúol central|nucleoide)/giu}
};
const game=location.pathname.split("/").find(x=>Object.hasOwn(rules,x));if(!game)return;
for(const [id,re] of Object.entries(rules[game])){const el=document.getElementById(id);if(!el)continue;const observer=new MutationObserver(apply);function apply(){observer.disconnect();const walker=document.createTreeWalker(el,NodeFilter.SHOW_TEXT);const nodes=[];while(walker.nextNode()){const n=walker.currentNode;if(!n.parentElement.closest(".keyword,button,svg"))nodes.push(n)}for(const n of nodes){const s=n.data,rx=new RegExp(re.source,re.flags.includes("g")?re.flags:re.flags+"g");let end=0,changed=false;const f=document.createDocumentFragment();for(const m of s.matchAll(rx)){const word=m[1]||m[0],start=m.index+m[0].indexOf(word);if(!word||start<end)continue;f.append(s.slice(end,start));const strong=document.createElement("strong");strong.className="keyword";strong.textContent=word;f.append(strong);end=start+word.length;changed=true}if(changed){f.append(s.slice(end));n.replaceWith(f)}}observer.observe(el,{childList:true,subtree:true,characterData:true})}apply()}
})();
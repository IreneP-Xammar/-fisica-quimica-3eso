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
["Aigua amb pols de guix en suspensió","Pols de guix","filter","heterogènia","Un filtre adequat reté el sòlid suspès.","💧"],
["Peces grans de plàstic i granets petits de sorra","Peces grans","sieve","heterogènia","La diferència de mida permet separar els sòlids amb un garbell.","📦"]
];
cases.push(...[["Claus de ferro i fragments d'alumini de mida similar","Ferro","magnet","heterogènia","El ferro és ferromagnètic; l'alumini no és atret apreciablement per un imant ordinari.",["iron","aluminium"]],["Fils de coure i claus de ferro de mida similar","Ferro","magnet","heterogènia","El coure no és ferromagnètic, a diferència del ferro.",["iron","copper"]],["Ferro, alumini i coure en fragments de mida similar","Ferro","magnet","heterogènia","L'imant recupera el ferro i deixa els altres dos metalls.",["iron","aluminium","copper"]],["Trossos grans d'alumini i sorra fina","Alumini","sieve","heterogènia","El garbell separa per mida, no per magnetisme.",["aluminium","sand"]],["Fragments grans de coure i sorra fina","Coure","sieve","heterogènia","La malla reté els fragments grans de coure.",["copper","sand"]],["Grava grossa i pols de carbonat de calci","Grava","sieve","heterogènia","Les partícules fines travessen la malla.",["gravel","chalk"]],["Aigua i carbonat de calci en suspensió","Carbonat de calci","filter","heterogènia","El filtre reté les partícules sòlides en suspensió.",["water","chalk"]],["Oli amb fragments de paper en suspensió","Paper","filter","heterogènia","El filtre reté el paper i deixa passar l'oli.",["oil","paper"]],["Aigua amb fragments de coure en suspensió","Coure","filter","heterogènia","El filtre reté els fragments de coure.",["water","copper"]],["Aigua salada i oli en dues capes","Oli","decant","heterogènia","L'oli és immiscible amb l'aigua salada; la sal continua dissolta.",["water","oil"]],["Aigua ensucrada i oli en dues capes","Dissolució aquosa de sucre","decant","heterogènia","La decantació separa les dues fases líquides immiscibles.",["water","oil"]],["Aigua amb bicarbonat de sodi completament dissolt","Aigua","distill","homogènia","Es recupera l'aigua condensant-ne el vapor.",["water"]],["Dissolució aquosa saturada de bicarbonat de sodi","Cristalls de bicarbonat","crystal","homogènia","La concentració per evaporació a temperatura moderada permet formar cristalls.",["water"]],["Aigua de mar filtrada, amb sals dissoltes","Aigua","distill","homogènia","Les sals no passen al destil·lat en condicions ordinàries.",["water"]],["Dissolució aquosa concentrada de sal comuna","Cristalls de sal","crystal","homogènia","L'evaporació parcial permet recuperar sal cristal·litzada.",["water"]],["Oli amb sorra fina en suspensió","Sorra","filter","heterogènia","La filtració reté la sorra sense haver de separar líquids immiscibles.",["oil","sand"]],["Aigua amb sal dissolta i fragments de paper","Paper","filter","heterogènia","El paper queda al filtre; la sal dissolta passa amb l'aigua.",["water","paper"]],["Aigua amb sucre dissolt i fragments d'alumini","Alumini","filter","heterogènia","El filtre reté l'alumini però no el sucre dissolt.",["water","aluminium"]],["Fragments grans de suro i granets petits de coure","Suro","sieve","heterogènia","La diferència de mida permet separar-los amb una malla.",["cork","copper"]],["Ferro i fragments de vidre de mida similar","Ferro","magnet","heterogènia","El vidre no és ferromagnètic.",["iron","glass"]],["Aigua amb sal dissolta i oli en dues capes","Fase aquosa salada","decant","heterogènia","Es recupera la fase aquosa inferior sense separar encara la sal.",["water","oil"]],["Dissolució aquosa diluïda de sal comuna","Aigua destil·lada","distill","homogènia","La condensació del vapor permet recuperar aigua separada de la sal.",["water"]],["Dissolució aquosa concentrada de sucre","Cristalls de sucre","crystal","homogènia","En concentrar la dissolució fins a la sobresaturació es formen cristalls.",["water"]]]);
cases.push(...[["Claus d'acer al carboni i fragments de llautó de mida similar","Acer al carboni","magnet","heterogènia","L'acer al carboni és ferromagnètic; l'altre material no és atret apreciablement.",["iron","brass"]],["Claus d'acer al carboni i fragments de zinc de mida similar","Acer al carboni","magnet","heterogènia","L'acer al carboni és ferromagnètic; l'altre material no és atret apreciablement.",["iron","zinc"]],["Claus d'acer al carboni i fragments d'estany de mida similar","Acer al carboni","magnet","heterogènia","L'acer al carboni és ferromagnètic; l'altre material no és atret apreciablement.",["iron","tin"]],["Claus d'acer al carboni i fragments de quars de mida similar","Acer al carboni","magnet","heterogènia","L'acer al carboni és ferromagnètic; l'altre material no és atret apreciablement.",["iron","quartz"]],["Claus d'acer al carboni i fragments de PET de mida similar","Acer al carboni","magnet","heterogènia","L'acer al carboni és ferromagnètic; l'altre material no és atret apreciablement.",["iron","pet"]],["Claus d'acer al carboni i fragments de polietilè de mida similar","Acer al carboni","magnet","heterogènia","L'acer al carboni és ferromagnètic; l'altre material no és atret apreciablement.",["iron","poly"]],["Claus d'acer al carboni i fragments de granit de mida similar","Acer al carboni","magnet","heterogènia","L'acer al carboni és ferromagnètic; l'altre material no és atret apreciablement.",["iron","granite"]],["Fragments grossos de llautó i sorra fina","llautó","sieve","heterogènia","La malla reté els fragments grossos i deixa passar la sorra fina.",["brass","sand"]],["Fragments grossos de zinc i sorra fina","zinc","sieve","heterogènia","La malla reté els fragments grossos i deixa passar la sorra fina.",["zinc","sand"]],["Fragments grossos d'estany i sorra fina","estany","sieve","heterogènia","La malla reté els fragments grossos i deixa passar la sorra fina.",["tin","sand"]],["Fragments grossos de quars i sorra fina","quars","sieve","heterogènia","La malla reté els fragments grossos i deixa passar la sorra fina.",["quartz","sand"]],["Fragments grossos de marbre i sorra fina","marbre","sieve","heterogènia","La malla reté els fragments grossos i deixa passar la sorra fina.",["marble","sand"]],["Fragments grossos de granit i sorra fina","granit","sieve","heterogènia","La malla reté els fragments grossos i deixa passar la sorra fina.",["granite","sand"]],["Fragments grossos de PET i sorra fina","PET","sieve","heterogènia","La malla reté els fragments grossos i deixa passar la sorra fina.",["pet","sand"]],["Fragments grossos de polietilè i sorra fina","polietilè","sieve","heterogènia","La malla reté els fragments grossos i deixa passar la sorra fina.",["poly","sand"]],["Fragments grossos de poliestirè i sorra fina","poliestirè","sieve","heterogènia","La malla reté els fragments grossos i deixa passar la sorra fina.",["foam","sand"]],["Fragments grossos de cartró i sorra fina","cartró","sieve","heterogènia","La malla reté els fragments grossos i deixa passar la sorra fina.",["card","sand"]],["Aigua amb argila en suspensió","argila","filter","heterogènia","Un filtre adequat reté les partícules sòlides en suspensió.",["water","clay"]],["Aigua amb cotó en suspensió","cotó","filter","heterogènia","Un filtre adequat reté les partícules sòlides en suspensió.",["water","cotton"]],["Aigua amb cartró en suspensió","cartró","filter","heterogènia","Un filtre adequat reté les partícules sòlides en suspensió.",["water","card"]],["Aigua amb fibres de fusta en suspensió","fibres de fusta","filter","heterogènia","Un filtre adequat reté les partícules sòlides en suspensió.",["water","wood"]],["Aigua amb cafè mòlt en suspensió","cafè mòlt","filter","heterogènia","Un filtre adequat reté les partícules sòlides en suspensió.",["water","coffee"]],["Aigua amb pols de marbre en suspensió","pols de marbre","filter","heterogènia","Un filtre adequat reté les partícules sòlides en suspensió.",["water","marble"]],["Aigua amb fragments de PET en suspensió","fragments de PET","filter","heterogènia","Un filtre adequat reté les partícules sòlides en suspensió.",["water","pet"]],["Aigua amb fragments de zinc en suspensió","fragments de zinc","filter","heterogènia","Un filtre adequat reté les partícules sòlides en suspensió.",["water","zinc"]],["aigua mineral i oli de gira-sol en dues capes","oli de gira-sol","decant","heterogènia","Els líquids immiscibles formen fases de densitat diferent.",["water","oil"]],["aigua amb glucosa dissolta i oli de gira-sol en dues capes","oli de gira-sol","decant","heterogènia","Els líquids immiscibles formen fases de densitat diferent.",["water","oil"]],["aigua amb clorur de potassi dissolt i oli de gira-sol en dues capes","oli de gira-sol","decant","heterogènia","Els líquids immiscibles formen fases de densitat diferent.",["water","oil"]],["aigua mineral i oli d'oliva en dues capes","oli d'oliva","decant","heterogènia","Els líquids immiscibles formen fases de densitat diferent.",["water","oil"]],["aigua amb glucosa dissolta i oli d'oliva en dues capes","oli d'oliva","decant","heterogènia","Els líquids immiscibles formen fases de densitat diferent.",["water","oil"]],["aigua amb clorur de potassi dissolt i oli d'oliva en dues capes","oli d'oliva","decant","heterogènia","Els líquids immiscibles formen fases de densitat diferent.",["water","oil"]],["Aigua amb glucosa dissolta","Aigua destil·lada","distill","homogènia","El vapor d'aigua es recupera per condensació i el solut queda al recipient.",["water"]],["Dissolució aquosa saturada de glucosa","Cristalls de glucosa","crystal","homogènia","En concentrar la dissolució es pot recuperar el solut per cristal·lització.",["water"]],["Aigua amb clorur de potassi dissolt","Aigua destil·lada","distill","homogènia","El vapor d'aigua es recupera per condensació i el solut queda al recipient.",["water"]],["Dissolució aquosa saturada de clorur de potassi","Cristalls de clorur de potassi","crystal","homogènia","En concentrar la dissolució es pot recuperar el solut per cristal·lització.",["water"]],["Aigua amb àcid cítric dissolt","Aigua destil·lada","distill","homogènia","El vapor d'aigua es recupera per condensació i el solut queda al recipient.",["water"]],["Dissolució aquosa saturada d'àcid cítric","Cristalls d'àcid cítric","crystal","homogènia","En concentrar la dissolució es pot recuperar el solut per cristal·lització.",["water"]]]);
const $=id=>document.getElementById(id);

// Gràfics vectorials amb formes de píxel, reutilitzables.
const sprites={
 iron:'<path fill="#aabaca" d="M2 4H14V8H10V25H6V8H2Z M17 9H29V13H25V28H21V13H17Z"/>',
 sand:'<path fill="#c69c61" d="M0 28V23H5V17H11V10H20V17H26V23H32V28Z"/><path stroke="#efd29a" stroke-width="2" d="M9 22h3m5-7h3m2 9h3"/>',
 plastic:'<path fill="#4a9d8d" d="M11 2H21V8H25V28H7V8H11Z"/><path fill="#efb34d" d="M11 2H21V6H11Z"/><path fill="#d4e4cb" d="M7 15H25V21H7Z"/>',
 gravel:'<path fill="#8592a4" d="M1 15L10 7L19 12L17 25H3Z M18 17L25 10L32 18V28H18Z"/>',
 glass:'<path fill="#8bd4c1" d="M2 28L9 2L17 16L13 28Z M17 28L29 3L32 25Z"/>',
 wood:'<path fill="#ac7846" d="M1 22L12 12L18 17L28 9L32 28H1Z"/><path stroke="#e0b47c" d="M5 24l9-7m8 6l6-8"/>',
 cork:'<rect x="4" y="6" width="12" height="22" fill="#c69c61"/><rect x="20" y="12" width="10" height="16" fill="#aa794b"/>'
};
Object.assign(sprites,{aluminium:'<path fill="#d2e0eb" d="M3 9H28V28H3Z"/><path fill="#8fa7bd" d="M3 9L10 3H30L28 9Z M28 9H30V23L28 28Z"/>',copper:'<path fill="#c47b43" d="M3 5H9V21H23V5H29V27H3Z"/><path fill="#f1b27b" d="M3 5H6V24H26V5H29V27H3Z"/>',chalk:'<path fill="#eee9d9" d="M1 28V22H8V15H16V10H23V18H30V28Z"/>',paper:'<path fill="#eee9d9" d="M5 4H23L29 10V28H5Z"/><path stroke="#8496b3" d="M9 14H24M9 19H24"/>',water:'<rect x="3" y="12" width="26" height="16" fill="#399fd6"/>',oil:'<rect x="3" y="12" width="26" height="16" fill="#d4a135"/>'});
Object.assign(sprites,{"brass":"<path fill=\"#c5a34d\" d=\"M3 9H28V28H3Z M3 9L10 3H30L28 9Z\"/><path stroke=\"#ffffff\" opacity=\".45\" stroke-width=\"2\" d=\"M7 18h6m7 4h5\"/>","zinc":"<path fill=\"#8fa9bb\" d=\"M3 9H28V28H3Z M3 9L10 3H30L28 9Z\"/><path stroke=\"#ffffff\" opacity=\".45\" stroke-width=\"2\" d=\"M7 18h6m7 4h5\"/>","tin":"<path fill=\"#c4cbd2\" d=\"M3 9H28V28H3Z M3 9L10 3H30L28 9Z\"/><path stroke=\"#ffffff\" opacity=\".45\" stroke-width=\"2\" d=\"M7 18h6m7 4h5\"/>","quartz":"<path fill=\"#e6d9f1\" d=\"M2 28V18L10 7L20 12L27 5L31 28Z\"/><path stroke=\"#ffffff\" opacity=\".45\" stroke-width=\"2\" d=\"M7 18h6m7 4h5\"/>","marble":"<path fill=\"#e3e1d7\" d=\"M2 28V18L10 7L20 12L27 5L31 28Z\"/><path stroke=\"#ffffff\" opacity=\".45\" stroke-width=\"2\" d=\"M7 18h6m7 4h5\"/>","granite":"<path fill=\"#8e858b\" d=\"M2 28V18L10 7L20 12L27 5L31 28Z\"/><path stroke=\"#ffffff\" opacity=\".45\" stroke-width=\"2\" d=\"M7 18h6m7 4h5\"/>","pet":"<path fill=\"#69b6ce\" d=\"M11 2H21V8H25V28H7V8H11Z\"/><path stroke=\"#ffffff\" opacity=\".45\" stroke-width=\"2\" d=\"M7 18h6m7 4h5\"/>","poly":"<path fill=\"#81b58a\" d=\"M11 2H21V8H25V28H7V8H11Z\"/><path stroke=\"#ffffff\" opacity=\".45\" stroke-width=\"2\" d=\"M7 18h6m7 4h5\"/>","foam":"<path fill=\"#f1eee1\" d=\"M3 10H26V16H30V28H3Z\"/><path stroke=\"#ffffff\" opacity=\".45\" stroke-width=\"2\" d=\"M7 18h6m7 4h5\"/>","card":"<path fill=\"#b58b59\" d=\"M3 10H26V16H30V28H3Z\"/><path stroke=\"#ffffff\" opacity=\".45\" stroke-width=\"2\" d=\"M7 18h6m7 4h5\"/>","clay":"<path fill=\"#b97c62\" d=\"M2 28V18L10 7L20 12L27 5L31 28Z\"/><path stroke=\"#ffffff\" opacity=\".45\" stroke-width=\"2\" d=\"M7 18h6m7 4h5\"/>","cotton":"<path fill=\"#f4efe4\" d=\"M3 10H26V16H30V28H3Z\"/><path stroke=\"#ffffff\" opacity=\".45\" stroke-width=\"2\" d=\"M7 18h6m7 4h5\"/>","coffee":"<path fill=\"#79523d\" d=\"M2 28V18L10 7L20 12L27 5L31 28Z\"/><path stroke=\"#ffffff\" opacity=\".45\" stroke-width=\"2\" d=\"M7 18h6m7 4h5\"/>"});
const svg=(body,view="0 0 96 40")=>'<svg xmlns="http://www.w3.org/2000/svg" viewBox="'+view+'" shape-rendering="crispEdges" aria-hidden="true">'+body+'</svg>';
function cargoArt(c){
 const n=cases.indexOf(c);
 if(n>=15){const parts=c[5];if(parts[0]==="water"||parts[0]==="oil"){const color=parts[0]==="oil"?"#d4a135":"#399fd6";let art='<rect x="27" y="12" width="42" height="25" fill="'+color+'"/>';if(parts[1]==="oil")art+='<rect x="27" y="8" width="42" height="10" fill="#d4a135"/>';else if(parts[1])art+='<g transform="translate(36 18) scale(.65)">'+sprites[parts[1]]+'</g>';return svg(art+'<path d="M24 3V38H72V3" fill="none" stroke="#a9c5db" stroke-width="3"/>');}return svg(parts.map((p,i)=>'<g transform="translate('+(5+i*29)+' 8)">'+sprites[p]+'</g>').join(""));}
 if([1,3,4,5,7,9,10,11,13].includes(n)){
 let liquid='<rect x="27" y="15" width="42" height="21" fill="#399fd6"/><path stroke="#81dcff" stroke-width="2" d="M27 15H69"/>';
 if(n===3||n===9)liquid+='<rect x="27" y="10" width="42" height="12" fill="#d4a135"/>';
 if(n===1||n===13)liquid+='<path fill="#c69c61" d="M29 32h7v3h-7z M42 25h3v3h-3z M58 30h6v4h-6z"/>';
 if(n===7)liquid+='<path fill="#eee9d9" d="M32 20h8v6h-8z M51 27h10v6H51z"/>';
 return svg(liquid+'<path d="M24 3V38H72V3" fill="none" stroke="#a9c5db" stroke-width="3"/><path stroke="#d8efff" d="M30 5V13"/>');
 }
 const parts=({0:["iron","sand","plastic"],2:["sand","gravel"],6:["iron","wood"],8:["glass","sand"],12:["iron","cork"],14:["plastic","sand"]})[n]||["gravel"];
 return svg(parts.map((p,i)=>'<g transform="translate('+(8+i*26)+' 8) '+(n===14&&i===1?'scale(.6)':'')+'">'+sprites[p]+'</g>').join(""));
}
const machineArt={
 magnet:'<path d="M5 4H12V21H20V4H27V24L22 29H10L5 24Z" fill="#d75c64"/><path fill="#c5d5e5" d="M5 4H12V11H5Z M20 4H27V11H20Z"/>',
 filter:'<path fill="#9bb6cb" d="M3 4H29L19 19V29H13V19Z"/><path stroke="#34485f" stroke-width="2" d="M7 9H25M10 13H22"/>',
 sieve:'<rect x="3" y="7" width="26" height="20" fill="#34485f" stroke="#c5d5e5" stroke-width="3"/><path stroke="#9bb6cb" d="M8 9V25M14 9V25M20 9V25M26 9V25M5 13H27M5 19H27"/>',
 decant:'<path fill="#399fd6" d="M5 4H27V22L18 28H14L5 22Z"/><path fill="#d4a135" d="M5 4H27V12H5Z"/><path stroke="#c5d5e5" stroke-width="2" d="M5 3V22L16 29L27 22V3M16 29V32"/>',
 distill:'<path fill="#399fd6" d="M3 16H15V29H3Z"/><path fill="none" stroke="#c5d5e5" stroke-width="3" d="M3 29V16H6V5H12V16H15V29Z M12 7H25V20"/><path fill="#399fd6" d="M20 20H30V29H20Z"/>',
 crystal:'<path fill="#b69cff" d="M3 21L9 7L15 21L9 29Z M15 20L23 3L30 20L23 29Z"/><path stroke="#e4dcff" d="M9 7V29M23 3V29"/>'
};

function processArt(id,c){
 const n=cases.indexOf(c), blue="#399fd6", edge="#a9c5db";
 const vessel=(x,y,w,h)=>'<path d="M'+x+' '+y+'v'+h+'h'+w+'v-'+h+'" fill="none" stroke="'+edge+'" stroke-width="2"/>';
 const rect=(x,y,w,h,fill,cls="")=>'<rect class="'+cls+'" x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+fill+'"/>';
 const group=(x,y,art,cls="")=>'<g transform="translate('+x+' '+y+')"><g class="'+cls+'">'+art+'</g></g>';
 let art="";
 if(id==="magnet"){
 const rest=n>=15?c[5].slice(1).map((p,i)=>group(54+i*30,23,sprites[p])).join(""):n===0?group(54,23,sprites.sand)+group(85,23,sprites.plastic):group(70,23,sprites[n===6?"wood":"cork"]);
 art=rest+group(17,0,machineArt.magnet)+group(17,25,sprites.iron,"lift");
 }else if(id==="filter"){
 const solid=n>=15?({copper:"#c47b43",aluminium:"#d2e0eb",paper:"#eee9d9",chalk:"#eee9d9"}[c[5][1]]||"#c69c61"):n===7?"#eee9d9":"#c69c61";
 art='<path d="M37 4H83L65 26V32H55V26Z" fill="#53637a" stroke="'+edge+'" stroke-width="2"/>'+rect(43,9,34,8,n>=15&&c[5][0]==="oil"?"#d4a135":blue,"drain")+rect(47,17,26,4,solid)+rect(58,26,4,14,n>=15&&c[5][0]==="oil"?"#d4a135":blue,"flow")+vessel(43,37,34,15)+rect(45,40,30,11,n>=15&&c[5][0]==="oil"?"#d4a135":blue,"fillup");
 }else if(id==="sieve"){
 const coarse=n>=15?c[5][0]:n===2?"gravel":n===8?"glass":"plastic";
 art=group(44,0,sprites[coarse],"shake")+'<g class="shake"><path d="M27 27H93V31H27Z" fill="'+edge+'"/><path d="M30 27v4m8-4v4m8-4v4m8-4v4m8-4v4m8-4v4m8-4v4m8-4v4" stroke="#34485f"/></g>'+[38,51,65,79].map(x=>rect(x,23,3,3,"#c69c61","fall")).join("")+vessel(28,38,64,14)+rect(31,47,58,4,"#c69c61","appear");
 }else if(id==="decant"){
 art=rect(23,8,34,10,"#d4a135","settle")+rect(23,18,34,20,blue,"drain")+vessel(21,3,38,36)+'<path d="M40 39V45H78V34" fill="none" stroke="'+edge+'" stroke-width="3"/><path class="stream" d="M40 39V45H78V34" fill="none" stroke="'+blue+'" stroke-width="2"/>'+vessel(66,30,32,22)+rect(68,39,28,12,blue,"fillup");
 }else if(id==="distill"){
 art=vessel(10,20,34,31)+rect(12,31,30,19,blue,"drain")+rect(12,48,30,2,"#d8e3ec","appear")+'<path d="M10 20H44M27 20V8H85V32" fill="none" stroke="'+edge+'" stroke-width="4"/><path d="M49 4H78V12H49Z" fill="#53637a" stroke="#81dcff"/><path class="stream" d="M27 20V8H85V32" fill="none" stroke="#81dcff" stroke-width="2"/>'+vessel(73,31,30,21)+rect(75,41,26,10,blue,"fillup");
 }else{
 art=vessel(30,8,60,44)+rect(32,18,56,33,blue,"drain")+group(44,19,machineArt.crystal,"grow")+'<path class="vapour" d="M43 14V3M60 14V3M77 14V3" stroke="#81dcff" stroke-width="2" stroke-dasharray="3 3"/>';
 }
 return svg(art,"0 0 120 56");
}
function animateProcess(id,c){
 const cargo=$("cargo");cargo.className="cargo processing";cargo.innerHTML=processArt(id,c);
}

const descriptions={magnet:"Separa materials ferromagnètics de la resta de components.",filter:"Separa un sòlid en suspensió d'un líquid mitjançant un filtre.",sieve:"Separa partícules sòlides de diferents dimensions.",decant:"Separa components aprofitant les diferències de densitat.",distill:"Separa components aprofitant les diferències de volatilitat, mitjançant vaporització i condensació.",crystal:"Recupera un solut dissolt mitjançant la formació de cristalls."};
function preview(id){if(locked)return;const m=machines.find(m=>m[0]===id);$("feedback").textContent=m[2]+" · "+m[3]+": "+descriptions[id];}
function clearPreview(){if(!locked)$("feedback").textContent="Passa el ratolí per sobre d'una màquina per consultar-ne la funció.";}
function signal(state,label){$("signal").dataset.state=state;$("signal-text").textContent=label;}


const recipes=[
 {solid:"sorra fina",sprite:"sand",solute:"sal",end:"crystal",goal:"Cristalls de sal"},
 {solid:"paper",sprite:"paper",solute:"sucre",end:"crystal",goal:"Cristalls de sucre"},
 {solid:"carbonat de calci en suspensió",sprite:"chalk",solute:"sal",end:"distill",goal:"Aigua destil·lada"},
 {solid:"fragments de coure",sprite:"copper",solute:"sucre",end:"distill",goal:"Aigua destil·lada"},
 {solid:"fragments d'alumini",sprite:"aluminium",solute:"sal",end:"crystal",goal:"Cristalls de sal"},
 {solid:"sorra fina",sprite:"sand",solute:"sucre",end:"distill",goal:"Aigua destil·lada"},
 {solid:"paper",sprite:"paper",solute:"sal",end:"distill",goal:"Aigua destil·lada"},
 {solid:"carbonat de calci en suspensió",sprite:"chalk",solute:"sucre",end:"crystal",goal:"Cristalls de sucre"},
 {solid:"fragments de coure",sprite:"copper",solute:"sal",end:"crystal",goal:"Cristalls de sal"},
 {solid:"fragments d'alumini",sprite:"aluminium",solute:"sucre",end:"distill",goal:"Aigua destil·lada"}
];
recipes.push(...[{"solid":"argila en suspensió","sprite":"clay","solute":"glucosa","end":"crystal","goal":"Cristalls de glucosa"},{"solid":"argila en suspensió","sprite":"clay","solute":"clorur de potassi","end":"crystal","goal":"Cristalls de clorur de potassi"},{"solid":"argila en suspensió","sprite":"clay","solute":"àcid cítric","end":"distill","goal":"Aigua destil·lada"},{"solid":"fibres de cotó","sprite":"cotton","solute":"glucosa","end":"crystal","goal":"Cristalls de glucosa"},{"solid":"fibres de cotó","sprite":"cotton","solute":"clorur de potassi","end":"crystal","goal":"Cristalls de clorur de potassi"},{"solid":"fibres de cotó","sprite":"cotton","solute":"àcid cítric","end":"distill","goal":"Aigua destil·lada"},{"solid":"cartró","sprite":"card","solute":"glucosa","end":"crystal","goal":"Cristalls de glucosa"},{"solid":"cartró","sprite":"card","solute":"clorur de potassi","end":"crystal","goal":"Cristalls de clorur de potassi"},{"solid":"cartró","sprite":"card","solute":"àcid cítric","end":"distill","goal":"Aigua destil·lada"},{"solid":"pols de marbre","sprite":"marble","solute":"glucosa","end":"crystal","goal":"Cristalls de glucosa"},{"solid":"pols de marbre","sprite":"marble","solute":"clorur de potassi","end":"crystal","goal":"Cristalls de clorur de potassi"},{"solid":"pols de marbre","sprite":"marble","solute":"àcid cítric","end":"distill","goal":"Aigua destil·lada"},{"solid":"fragments de PET","sprite":"pet","solute":"glucosa","end":"crystal","goal":"Cristalls de glucosa"},{"solid":"fragments de PET","sprite":"pet","solute":"clorur de potassi","end":"crystal","goal":"Cristalls de clorur de potassi"},{"solid":"fragments de PET","sprite":"pet","solute":"àcid cítric","end":"distill","goal":"Aigua destil·lada"},{"solid":"fibres de fusta","sprite":"wood","solute":"glucosa","end":"crystal","goal":"Cristalls de glucosa"},{"solid":"fibres de fusta","sprite":"wood","solute":"clorur de potassi","end":"crystal","goal":"Cristalls de clorur de potassi"},{"solid":"fibres de fusta","sprite":"wood","solute":"àcid cítric","end":"distill","goal":"Aigua destil·lada"}]);
let multi=null,remaining=[],mistake=false,stepDone=0,advanceStage=false;
function makeMulti(recipe){
 return {recipe,steps:level===4?["filter",recipe.end]:["magnet","filter",recipe.end]};
}
function multiMixture(){
 const r=multi.recipe, parts=[];
 if(remaining.includes("magnet"))parts.push("llimadures de ferro");
 if(remaining.includes("filter"))parts.push(r.solid);
 parts.push("aigua amb "+r.solute+" "+(["sal","glucosa"].includes(r.solute)?"dissolta":"dissolt"));
 return parts.join(", ");
}
function multiCargo(){
 const r=multi.recipe;
 let art='<rect x="27" y="12" width="42" height="25" fill="#399fd6"/>';
 if(remaining.includes("filter"))art+='<g transform="translate(30 19) scale(.5)">'+sprites[r.sprite]+'</g>';
 if(remaining.includes("magnet"))art+='<g transform="translate(49 20) scale(.5)">'+sprites.iron+'</g>';
 return svg(art+'<path d="M24 3V38H72V3" fill="none" stroke="#a9c5db" stroke-width="3"/>');
}
function stageDisplay(){
 locked=false;advanceStage=false;
 $("target").textContent="Recupera: "+multi.recipe.goal;
 $("mixture").textContent="Etapa "+(stepDone+1)+"/"+multi.steps.length+" · "+multiMixture();
 $("cargo").className="cargo";$("cargo").innerHTML=multiCargo();
 $("next").disabled=true;$("next").textContent="Lot següent →";signal("idle","En espera");
 for(const b of $("tools").querySelectorAll("button[data-id]")){b.disabled=false;b.classList.remove("correct","wrong");}
 clearPreview();
}
function answerMulti(id){
 if(locked)return;
 locked=true;
 const r=multi.recipe;
 // En el nivell 5 es pot filtrar primer: després cal separar el ferro del residu
 // només si es vol recuperar també el ferro. Aquí l'objectiu és el producte final:
 // filtrar elimina els dos sòlids alhora, de manera que també és una ruta vàlida.
 const valid=remaining.includes(id)&&(id==="magnet"||id==="filter"||remaining.length===1);
 signal(valid?"ok":"bad",valid?"Correcte":"Incorrecte");
 for(const b of $("tools").querySelectorAll("button[data-id]")){b.disabled=true;if(b.dataset.id===id)b.classList.add(valid?"correct":"wrong");}
 if(!valid){
 mistake=true;$("feedback").textContent="Aquesta operació no resol l'etapa actual. Revisa els components que encara queden. Pots tornar-ho a intentar; aquest lot no puntuarà.";
 advanceStage=true;$("next").textContent="Reintenta l'etapa →";$("next").disabled=false;$("next").focus();return;
 }
 remaining=remaining.filter(x=>x!==id);stepDone++;
 if(id==="filter"&&remaining.includes("magnet")){remaining=remaining.filter(x=>x!=="magnet");stepDone++;}
 const done=remaining.length===0;
 if(done&&!mistake)score+=100;
 levelHud();$("points").textContent=score+" punts";
 $("feedback").textContent=id==="magnet"?"El ferro queda separat de la resta.":id==="filter"?"Els sòlids en suspensió queden al filtre; el solut continua dissolt.":id==="distill"?"Recuperem l'aigua per condensació.":"Recuperem el solut en forma de cristalls.";
 if(done)$("feedback").textContent+=mistake?" Lot completat sense punts.":" Lot completat! +100 punts.";
 advanceStage=!done;
 $("next").textContent=!done?"Etapa següent →":score===5000?"Veure resultat":nextLevel()>level?"Nivell següent →":"Lot següent →";
 // Reutilitzem les animacions amb un cas equivalent.
 const sample=id==="magnet"?cases[17]:id==="filter"?cases[1]:id==="distill"?cases[4]:cases[5];
 animateProcess(id,sample);
 $("next").disabled=true;
 setTimeout(()=>{if(score>=5000){finish();return;}$("next").disabled=false;$("next").focus();},window.matchMedia("(prefers-reduced-motion: reduce)").matches?0:2000);
}

let queue=[],index=0,score=0,locked=false,level=1,lot=0;
const ranks=['Aprenent','Operari','Especialista','Cap de producció','Enginyeria de processos'];
const pools=[[0,1,2,6,7,8,12,13,14,15,16,18,19,20,21,23,33,34],[3,9,15,16,17,18,19,20,21,22,23,24,25,30,33,34],[4,5,10,11,17,24,25,26,27,28,29,30,31,32,35,36,37],[3,4,5,9,10,11,24,25,26,27,28,29,31,32,35,36,37],[4,5,10,11,24,25,26,27,28,29,31,32,35,36,37]];
const seenLots=new Set();
function lotKey(c){return c.recipe?"multi:"+JSON.stringify(c.recipe):"single:"+cases.indexOf(c);}
function refill(){const allowed=level===1?["magnet","filter","sieve"]:level===2?["magnet","filter","sieve","decant"]:machines.map(m=>m[0]);const all=level>=4?recipes.map(makeMulti):cases.filter(c=>allowed.includes(c[2]));const fresh=all.filter(c=>!seenLots.has(lotKey(c)));queue=shuffle(fresh.length?fresh:all);index=0;}
function levelHud(){ $('level').textContent='Nivell '+level+'/5 · '+ranks[level-1];$('level-progress').value=score-(level-1)*1000;$('goal').textContent=(level*1000)+' punts: '+(level===5?'final':'nivell següent');}
function nextLevel(){return Math.min(5,1+Math.floor(score/1000));}
function shuffle(a){for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
function start(){seenLots.clear();multi=null;advanceStage=false;level=1;lot=0;score=0;refill();$("restart").hidden=true;$("tools").hidden=false;show();}
function show(){locked=false;lot++;levelHud();const c=queue[index];seenLots.add(lotKey(c));$("progress").textContent="Lot "+lot;if(level>=4){multi=c;remaining=[...c.steps];mistake=false;stepDone=0;stageDisplay();return;}multi=null;$("points").textContent=score+" punts";$("target").textContent="Recupera: "+c[1];$("mixture").textContent="Mescla: "+c[0];clearPreview();$("next").hidden=false;$("next").disabled=true;$("next").textContent="Lot següent →";signal("idle","En espera");$("cargo").innerHTML=cargoArt(c);$("cargo").className="cargo";void $("cargo").offsetWidth;$("cargo").classList.add("arrive");for(const b of $("tools").querySelectorAll("button[data-id]")){b.disabled=false;b.classList.remove("correct","wrong");}}
function answer(id){if(locked)return;if(multi){answerMulti(id);return;}locked=true;const c=queue[index];const ok=id===c[2];if(ok)score+=100;levelHud();signal(ok?"ok":"bad",ok?"Correcte":"Incorrecte");$("points").textContent=score+" punts";for(const b of $("tools").querySelectorAll("button[data-id]")){b.disabled=true;if(b.dataset.id===c[2])b.classList.add("correct");else if(b.dataset.id===id)b.classList.add("wrong");}const name=machines.find(m=>m[0]===c[2])[2];$("feedback").textContent=(ok?"Correcte! +100 punts. ":"La màquina prevista és "+name+". ")+c[4]+" És una mescla "+c[3]+".";if(score===5000){$("next").textContent="Veure resultat";}else if(nextLevel()>level){$("next").textContent="Nivell següent →";$("feedback").textContent+=" · Nivell superat!";}else{$("next").textContent="Lot següent →";}$("next").hidden=false;if(ok){animateProcess(id,c);$("next").disabled=true;const delay=window.matchMedia("(prefers-reduced-motion: reduce)").matches?0:2000;setTimeout(()=>{if(score>=5000){finish();return;}$("next").disabled=false;$("next").focus();},delay);}else{$("next").disabled=false;$("next").focus();}}
function finish(){multi=null;signal("idle","Torn completat");$("tools").hidden=true;$("next").hidden=true;$("target").textContent="Torn completat!";$("mixture").textContent="Has superat els cinc nivells: "+score/100+" encerts de "+lot+" lots.";const saved=window.FQScores.save("recycle-factory",score);$("feedback").textContent=saved?"Puntuació final: "+score+" punts. Rècord local actualitzat si l'has superat.":"Puntuació final: "+score+" punts. No s'ha pogut desar el rècord local.";$("restart").hidden=false;$("restart").focus();window.FQSession?.complete("recycle-factory",score);}
for(const [id,icon,name,method] of machines){const wrapper=document.createElement("div");wrapper.className="tool-slot";const b=document.createElement("button");b.type="button";b.dataset.id=id;b.title=name+" · "+method;const s=document.createElement("span");s.innerHTML=svg(machineArt[id],"0 0 32 32");s.setAttribute("aria-hidden","true");const label=document.createElement("strong");label.textContent=({magnet:"Imant",filter:"Filtre",sieve:"Garbell",decant:"Decant.",distill:"Destil.",crystal:"Cristal."})[id];const sub=document.createElement("small");sub.textContent=String(machines.findIndex(m=>m[0]===id)+1);b.append(s,label,sub);b.addEventListener("mouseenter",()=>preview(id));b.addEventListener("mouseleave",clearPreview);b.addEventListener("focus",()=>preview(id));b.addEventListener("blur",clearPreview);b.addEventListener("click",()=>answer(id));const info=document.createElement("button");info.type="button";info.className="tool-info";info.textContent="i";info.setAttribute("aria-label","Informació: "+name);info.addEventListener("click",()=>preview(id));wrapper.append(b,info);$("tools").append(wrapper);}
$("next").addEventListener("click",()=>{if(multi&&advanceStage){stageDisplay();return;}if(score>=5000){finish();return;}if(nextLevel()>level){level=nextLevel();refill();}else{index++;if(index>=queue.length)refill();}show();$("tools").querySelector("button[data-id]").focus();});$("restart").addEventListener("click",()=>{start();$("tools").querySelector("button[data-id]").focus();});document.addEventListener("keydown",e=>{if(!e.repeat&&!e.altKey&&!e.ctrlKey&&!e.metaKey&&!locked&&/^[1-6]$/.test(e.key)){e.preventDefault();answer(machines[Number(e.key)-1][0]);}});start();
window.FQSession?.bind("recycle-factory",()=>score);

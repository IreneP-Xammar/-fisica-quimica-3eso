# Science Arcade · Registre de la transició Corporate Memphis

Registre tècnic i històric del redisseny, iniciat en una branca experimental a partir de main. El llibre d'estil oficial a partir de la transició és DESIGN.md; la versió clàssica es conserva a retro.

## Direcció artística
- Fons crema #FAF6EE i superfícies blanques, tinta #29334E, accent lila #6555BE, coral #EF806C i groc #F4CD69.
- Física #85B9DF, química #B5A0E5, biologia #86C5A3 i geologia #F4A261. El color acompanya les etiquetes; no les substitueix.
- Formes arrodonides, ombres planes, composició clara, il·lustració vectorial lúdica.
- Tipografia prevista: Outfit i Nunito Sans. En aquest pilot s'usa la pila tipogràfica del sistema quan no estan instal·lades: cap càrrega de fonts externes.
- Logotips SVG a assets/brand: logo.svg (complet), mark.svg (símbol) i favicon.svg (simplificat). Recreació vectorial del logotip aprovat, amb la silueta de les lletres traçada i la il·lustració redibuixada en colors plans.
- Focus visible, estats seleccionats amb contorn i text, respectar prefers-reduced-motion.

## Abast del redisseny
La portada nova està a index.html, amb estil exclusiu a shared/memphis-home.css. El catàleg, les puntuacions, els identificadors i les rutes dels 13 jocs són els mateixos que a main. La portada s'ha validat amb el professorat. Atom Builder i Atom Builder Redux són els pilots validats pel professorat. Tots 13 minijocs del catàleg tenen ara l'adaptació Corporate Memphis i miniatures coherents. Durant l'experiment, main i develop es van mantenir intactes.

## Validació
Comprovar localment la portada en ordinador i tauleta, els filtres de disciplina/curs/contingut i els rècords. Durant l'experiment, main havia de romandre intacta. La fusió a main només s'autoritza després de la validació docent.



## Kit d'interfície dels jocs
- Carregar shared/styles.css, shared/memphis-game.css i l'estil específic del joc, en aquest ordre. Afegir memphis-game i la classe de disciplina al body. El full comú experimental no s'aplica al catàleg ni als jocs retro.
- Navegació: fletxa i text Catàleg, logotip compacte, enllaç relatiu ../../index.html. Títol clar i disciplina/curs.
- HUD: nivell, progrés, puntuació, errors consecutius i controls de so; errors amb nombre i marques visibles, no només color.
- Botons amb objectiu tàctil de 44 px, acció principal lila, accions secundàries neutres, focus visible, estats desactivats i retroacció amb text.
- En fons clars, la classe keyword usa tinta ambre fosc #754700 sobre #FFF0CB, en negreta. Es conserva shared/keywords.js i la selecció original de paraules clau; no es revela la resposta.
- Atom Builder: protons coral #EF806C, neutrons groc #F4CD69 amb contorn discontinu, electrons blau #85B9DF. Etiquetes i comptadors corresponents a les partícules, amb colors de text foscos. Els radis, les posicions, el contingut dels reptes, el nombre de nivells, els errors, els punts i les claus de rècords no han canviat. game.js és el mateix que a main.
- Miniatures de catàleg SVG 16:9: representació de l'estat i la pantalla reals, no captures de navegador.

## Proves del pilot Atom Builder
- Prova de regressió sense dependències: node tests/atom-builder-smoke.cjs des de l'arrel del repositori. Executa el JavaScript real amb una simulació mínima del DOM: 30 encerts, tres nivells, ions, errors consecutius i reinici, finalització, rècords, partícules i preferències de so.
- Revisió estàtica d'identificadors i rutes HTML, XML de la miniatura i contrast dels principals parells de color (4,5:1 o superior).
- L'entorn local de proves no disposava de navegador; la validació interactiva del pilot es va fer amb el professorat. La miniatura s'ha renderitzat i revisat separadament.



## Atom Builder Redux
- Mateix kit comú de navegació, HUD, botons, retroacció i paraules clau que el pilot validat. Sense canvis al full comú ni al primer joc.
- L'àtom o ió es manté a l'esquerra i el diagrama d'orbitals a la dreta en ordinador; les files de subnivells estan alineades, amb una disposició adaptable a pantalles estretes. Les fletxes mantenen la forma, el sentit i la distinció entre buides i plenes; les ocupades són blau fosc i les buides tenen contorn visible. La llegenda explicita els dos estats i el comptador d'electrons és accessible.
- Els 36 controls d'espín, els subnivells 4s, 3d i 4p, l'ordre de les files, les regles de validació (inclosa la regla de Hund), els tres nivells, els errors i les puntuacions són els originals. game.js no s'ha modificat.
- Prova de regressió: node tests/atom-builder-redux-smoke.cjs des de l'arrel del repositori. Executa el JavaScript real amb una simulació mínima del DOM: 36 controls, subnivells addicionals, resposta incorrecta per Hund, 30 encerts, ions, errors, reinici, rècords i preferències de so.
- Revisió estàtica de rutes, IDs, miniatura SVG i contrast de text i fletxes. Els principals parells superen 4,5:1. Validació interactiva confirmada pel professorat; la miniatura no és una captura de pantalla.



## Adaptació dels onze jocs restants
- La resta de jocs conserva shared/styles.css i els seus estils de geometria, i carrega el kit comú shared/memphis-game.css i shared/memphis-remaining.css per aplicar les adaptacions visuals. Tots els identificadors i l'ordre dels scripts originals s'han conservat; només s'ha afegit una destinació main a l'enllaç de salt al contingut. No s'ha modificat cap game.js, el catàleg, els bancs de compostos, les dades cel·lulars, el so, les puntuacions ni el ressaltat semàntic.
- Recycle Factory: taller lila, senyal de lot, màquines i animacions de separació originals. Element Beat i Redux: carrils, franja d'encert i límit en colors contrastats; posicions originals. Density Lab: panells blaus i informació dels líquids amb text més contrastat.
- Formula Factory i Redux, Formula Builder: taula periòdica de 18 columnes amb desplaçament del contenidor a pantalles estretes, estats d'oxidació positius/negatius contrastats, opcions i safates de peces. Es mantenen els gestos, els controls i la nomenclatura validada.
- Molecule Detective: fons clar lila, colors científics de les molècules intactes, anells de selecció contrastats. Cell Builder i Redux: fons verd suau, contorns científics més visibles, peces i cintes amb les posicions, els gestos i la temporització originals. Mohs Lab: espais de mostra, instruments i quadern amb taronges suaus, ratlles i selecció visibles.
- Les onze miniatures s'han adaptat a partir de les representacions existents, redibuixant la paleta i l'emmarcat de la interfície però preservant els models i la composició general. Són miniatures SVG, no captures de pantalla.
- Proves: node tests/memphis-layout-smoke.cjs des de l'arrel del repositori revisa els 13 jocs, controls, rutes, sintaxi de JavaScript i miniatures. Revisió addicional abans de publicar: tots els IDs originals i l'ordre dels scripts dels onze jocs coincideixen amb la versió anterior; els onze SVG s'han renderitzat i inspeccionat. L'entorn local no disposava de navegador; la verificació interactiva dels onze jocs ha estat confirmada pel professorat.

## Tancament de la transició (17 de desembre de 2026)
- Validació docent dels tretze minijocs i autorització expressa de publicar el disseny Corporate Memphis a main.
- Branca retro creada a partir de l'últim main clàssic (f33e1584180cd6d04c0299ec08a48c9c1a9747da).
- Les tres proves de regressió s'han tornat a executar amb resultat satisfactori. La comparació de les branques confirma que no s'han modificat els game.js, el catàleg, el banc de compostos, les dades cel·lulars, el so, els rècords ni el ressaltat semàntic.
- A partir d'ara, DESIGN.md defineix l'estil oficial; develop és la branca de treball habitual.

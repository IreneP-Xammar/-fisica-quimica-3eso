# Science Arcade · Experiment Corporate Memphis

Branca experimental, creada a partir de main. No modifica la versió retro publicada.

## Direcció artística
- Fons crema #FAF6EE i superfícies blanques, tinta #29334E, accent lila #6555BE, coral #EF806C i groc #F4CD69.
- Física #85B9DF, química #B5A0E5, biologia #86C5A3 i geologia #F4A261. El color acompanya les etiquetes; no les substitueix.
- Formes arrodonides, ombres planes, composició clara, il·lustració vectorial lúdica.
- Tipografia prevista: Outfit i Nunito Sans. En aquest pilot s'usa la pila tipogràfica del sistema quan no estan instal·lades: cap càrrega de fonts externes.
- Logotips SVG a assets/brand: logo.svg (complet), mark.svg (símbol) i favicon.svg (simplificat). Recreació vectorial del logotip aprovat, amb la silueta de les lletres traçada i la il·lustració redibuixada en colors plans.
- Focus visible, estats seleccionats amb contorn i text, respectar prefers-reduced-motion.

## Abast del pilot
La portada nova està a index.html, amb estil exclusiu a shared/memphis-home.css. El catàleg, les puntuacions, els identificadors i les rutes dels 13 jocs són els mateixos que a main. La portada s'ha validat amb el professorat. Atom Builder és el primer minijoc pilot i el professorat n'ha confirmat el funcionament. Atom Builder Redux és el segon: tots dos tenen una nova interfície i una miniatura coherent. Els altres 11 jocs i les seves miniatures mantenen l'aspecte retro fins que se'n validi l'adaptació.

## Validació
Comprovar localment la portada en ordinador i tauleta, els filtres de disciplina/curs/contingut i els rècords. La publicació de main ha de romandre intacta, i una eventual URL de comparació requereix desplegament separat. No fusionar la branca experimental sense autorització docent.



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
- Pendent: verificació visual interactiva real en ordinador/tauleta, teclat i reproducció del so en el navegador; el navegador local de proves no estava disponible. La miniatura s'ha renderitzat i revisat separadament.



## Atom Builder Redux
- Mateix kit comú de navegació, HUD, botons, retroacció i paraules clau que el pilot validat. Sense canvis al full comú ni al primer joc.
- L'àtom o ió es manté a l'esquerra i el diagrama d'orbitals a la dreta en ordinador; les files de subnivells estan alineades, amb una disposició adaptable a pantalles estretes. Les fletxes mantenen la forma, el sentit i la distinció entre buides i plenes; les ocupades són blau fosc i les buides tenen contorn visible. La llegenda explicita els dos estats i el comptador d'electrons és accessible.
- Els 36 controls d'espín, els subnivells 4s, 3d i 4p, l'ordre de les files, les regles de validació (inclosa la regla de Hund), els tres nivells, els errors i les puntuacions són els originals. game.js no s'ha modificat.
- Prova de regressió: node tests/atom-builder-redux-smoke.cjs des de l'arrel del repositori. Executa el JavaScript real amb una simulació mínima del DOM: 36 controls, subnivells addicionals, resposta incorrecta per Hund, 30 encerts, ions, errors, reinici, rècords i preferències de so.
- Revisió estàtica de rutes, IDs, miniatura SVG i contrast de text i fletxes. Els principals parells superen 4,5:1. Pendent de validació visual i interactiva del professorat al navegador; la miniatura no és una captura de pantalla.

# Identitat visual de Science Arcade

Science Arcade — Juga, experimenta, aprèn.

## Estil oficial: Corporate Memphis

Identitat lúdica i accessible, amb formes geomètriques arrodonides, il·lustracions vectorials planes, ombres curtes, espais de respiració i contorns selectius. Prioritzar la claredat i el rigor científic; evitar l'estètica infantil o el text decoratiu. La versió retro es conserva a la branca `retro` i no es manté en paral·lel.

| Funció | Color |
| --- | --- |
| Fons crema | #FAF6EE |
| Superfície blanca | #FFFFFF |
| Tinta / text | #29334E |
| Lila principal | #6555BE |
| Coral | #EF806C |
| Groc | #F4CD69 |
| Física | #85B9DF |
| Química | #B5A0E5 |
| Biologia | #86C5A3 |
| Geologia | #F4A261 |
| Tecnologia | #F4CD69 |

Els colors de disciplina acompanyen etiquetes de text; no substitueixen la informació. La portada presenta les cinc disciplines en una fila a pantalla ampla i s’adapta a files de tres i dues o dues i una a amplades reduïdes. Prioritzar contrast WCAG de 4,5:1 per al text normal. Tipografies previstes: Outfit per als títols i Nunito Sans per al cos. Mentre no siguin disponibles localment, emprar la pila del sistema definida als CSS; no fer peticions externes.

Logotips vectorials a `assets/brand/`: `logo.svg` (complet), `mark.svg` (símbol) i `favicon.svg` (icona simplificada).

## Interfície de joc

- Prioritzar ordinadors i tauletes en horitzontal (referència 1366 × 768); procurar que la partida càpiga en una pantalla sense desplaçament vertical. Adaptar els controls a amplades reduïdes sense ocultar informació necessària.
- Fletxa gràfica i text **Menú principal** visibles a dalt, amb ruta relativa `../../index.html`. Títol, disciplina i curs.
- En completar tots els nivells, diàleg compartit «Enhorabona!» amb puntuació final, botó Menú principal i tancament (també amb Esc). Tancar-lo retorna a la portada. En cas de GAME OVER, mantenir el reinici del joc.
- HUD amb nivell, puntuació, progrés i errors consecutius quan correspongui; les marques de color han d'anar acompanyades de nombres o text. Respectar les regles pròpies de cada joc.
- Acció principal lila, accions secundàries neutres, botons arrodonits i objectius tàctils de 44 px sempre que sigui viable. Focus visible i accés per teclat i tacte.
- Retroacció textual d'encert i d'error; verd fosc sobre verd clar i coral fosc sobre coral clar. Botó de repte següent en posició estable. So opcional i respecte a `prefers-reduced-motion` quan sigui pertinent.
- Als jocs amb música, controls d’efectes i música separats, cadascun amb volum i estat activat/desactivat; crèdit musical visible. Música desactivada per defecte, sense efectes sobre la mecànica.
- No modificar la geometria, el significat dels colors científics o les mecàniques en fer adaptacions visuals. Els protons d'Atom Builder són coral, els neutrons grocs amb contorn discontinu i els electrons blaus; a Redux les fletxes ocupades són plenes i les buides tenen contorn.
- Miniatures SVG 16:9 fidels a la interfície i al contingut real, no reinterpretacions artístiques.

## Fulls d'estil

La portada carrega `shared/styles.css` i `shared/memphis-home.css`. Per a jocs nous, carregar `shared/styles.css`, `shared/memphis-game.css` i el CSS específic del joc, en aquest ordre; afegir al body la classe `memphis-game` i la disciplina. Els onze jocs adaptats en bloc conserven l'ordre de càrrega específic i afegeixen `shared/memphis-remaining.css` per preservar geometria i comportament; no reordenar-los sense provar-los. Reutilitzar el kit compartit i limitar els estils específics.

## Ressaltat semàntic

La classe compartida `keyword` aplica tinta ambre fosc #754700 sobre fons #FFF0CB, en negreta, a les paraules clau seleccionades pels enunciats i la retroacció. No revelar la resposta ni dependre només del color. Revisar contrast i llegibilitat en cada joc.

## Validació

Provar localment la portada, els filtres i els rècords, i els jocs en ordinador/tauleta; revisar navegació, teclat, arrossegament, so i retroacció. Executar les comprovacions descrites a CONTRIBUTING.md. El professorat valida la ciència, la llengua, l'experiència i la publicació. El registre de la transició i proves es conserva a DESIGN-MEMPHIS.md.

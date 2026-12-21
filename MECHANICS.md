# Catàleg de mecàniques reutilitzables de Science Arcade

Guia per al professorat i per als assistents de desenvolupament de l'Institut Eugeni Xammar. L'objectiu és ampliar la diversitat de mecàniques de joc i reutilitzar-les amb continguts, disciplines i cursos diferents, sense haver de reinventar cada joc.

Inventari revisat el 17 de desembre de 2026 a partir del codi de la versió `651e9ad` (Corporate Memphis). Incloïa els 13 minijocs del catàleg en aquell moment. Actualitzat el 18 de desembre de 2026 amb Element Pop, Element Pop Redux i Conductivity Connect. Els exemples d'adaptació són propostes, no jocs ja implementats ni continguts curriculars aprovats.

## 1. Classificació dels minijocs

Cada joc té cinc camps de classificació obligatoris, independentment de si és original o una variant:

| Camp | Definició |
| --- | --- |
| Família | Grup de mecàniques segons l'acció cognitiva dominant (què fa l'alumnat). |
| Mecànica | Patró concret d'interacció reutilitzable en temàtiques diferents. |
| Ciència | Disciplina: física, química, biologia, geologia o tecnologia. |
| Nivell educatiu | Curs destinatari (p. ex., 1r d'ESO). No és el nombre de nivells de dificultat de la partida. |
| Temàtica | Contingut curricular concret que treballa el joc. |

La família i la mecànica són independents de la ciència, el nivell educatiu i la temàtica. Les tres últimes es mantenen coherents amb `category`, `course` i `topic` de [shared/catalog.js](shared/catalog.js). S'assigna una família i una mecànica principals a cada joc; les interaccions secundàries es descriuen a la fitxa. Els valors estan pensats per ampliar-se quan s'introdueixin patrons nous, evitant noms duplicats per a la mateixa mecànica.

### Famílies i mecàniques actuals

| Família | Mecàniques |
| --- | --- |
| Reconeixement i associació | Associació rítmica, selecció múltiple, cerca visual dinàmica, classificació dinàmica, selecció de dianes emergents, connexió de classificació |
| Construcció | Construcció quantitativa, distribució amb restriccions, construcció combinatòria, construcció seqüencial, construcció espacial |
| Experimentació i raonament | Predicció experimental, experimentació i deducció |
| Resolució de processos | Selecció d'eines i processos, ajust de transmissions |

### Índex de jocs

| Joc | Família | Mecànica | Ciència | Nivell educatiu | Temàtica |
| --- | --- | --- | --- | --- | --- |
| [Recycle Factory](games/recycle-factory/index.html) | Resolució de processos | Selecció d'eines i processos | Química | 3r d'ESO | Separació de mescles |
| [Element Beat](games/element-beat/index.html) | Reconeixement i associació | Associació rítmica | Química | 3r d'ESO | Taula periòdica |
| [Element Beat Redux](games/element-beat-redux/index.html) | Reconeixement i associació | Associació rítmica | Química | 3r d'ESO | Taula periòdica |
| [Element Pop](games/element-pop/index.html) | Reconeixement i associació | Selecció de dianes emergents | Química | 3r d'ESO | Taula periòdica |
| [Element Pop Redux](games/element-pop-redux/index.html) | Reconeixement i associació | Selecció de dianes emergents | Química | 3r d'ESO | Taula periòdica |
| [Conductivity Connect](games/conductivity-connect/index.html) | Reconeixement i associació | Connexió de classificació | Tecnologia | 2n d'ESO | Conductivitat elèctrica |
| [Transmission Lab](games/transmission-lab/index.html) | Resolució de processos | Ajust de transmissions | Tecnologia | 3r d'ESO | Mecanismes i transmissions |
| [Density Lab](games/density-lab/index.html) | Experimentació i raonament | Predicció experimental | Física | 3r d'ESO | Densitat i flotabilitat |
| [Atom Builder](games/atom-builder/index.html) | Construcció | Construcció quantitativa | Química | 3r d'ESO | Estructura atòmica |
| [Atom Builder Redux](games/atom-builder-redux/index.html) | Construcció | Distribució amb restriccions | Química | 3r d'ESO | Configuració electrònica |
| [Formula Factory](games/formula-factory/index.html) | Construcció | Construcció combinatòria | Química | 3r d'ESO | Formulació |
| [Formula Factory Redux](games/formula-factory-redux/index.html) | Reconeixement i associació | Selecció múltiple | Química | 3r d'ESO | Formulació |
| [Molecule Detective](games/molecule-detective/index.html) | Reconeixement i associació | Cerca visual dinàmica | Química | 3r d'ESO | Molècules |
| [Formula Builder](games/formula-builder/index.html) | Construcció | Construcció seqüencial | Química | 3r d'ESO | Formulació |
| [Cell Builder](games/cell-builder/index.html) | Construcció | Construcció espacial | Biologia | 1r d'ESO | La cèl·lula |
| [Cell Builder Redux](games/cell-builder-redux/index.html) | Reconeixement i associació | Classificació dinàmica | Biologia | 1r d'ESO | La cèl·lula |
| [Mohs Lab](games/mohs-lab/index.html) | Experimentació i raonament | Experimentació i deducció | Geologia | 1r d'ESO | Minerals i escala de Mohs |

Els 17 jocs representen 15 mecàniques: Element Beat i Element Beat Redux comparteixen l'associació rítmica, i Element Pop i Element Pop Redux comparteixen la selecció de dianes emergents, sempre en sentits inversos.

**Llegenda de l'esforç d'adaptació** (indicat a cada fitxa, no és una classificació addicional): baix = predomina la substitució de dades i textos, amb ajustos de codi; mitjà = també cal canviar generació de reptes, validació o representació; alt = regles i model visual molt específics que cal redissenyar. No és una estimació de temps.

## 2. Fitxes dels jocs base

Cada fitxa individual comença amb les cinc classificacions i descriu el comportament que existeix al codi, identifica els punts que cal conservar i els que cal adaptar, i inclou una possible petició docent. Les puntuacions habituals són +100 per encert, 1.000 punts per nivell; l'encert reinicia els errors consecutius quan n'hi ha. Les excepcions i la unitat d'encert s'especifiquen a cada fitxa.

### Recycle Factory — seleccionar eines i encadenar processos

- **Família:** Resolució de processos
- **Mecànica:** Selecció d'eines i processos
- **Ciència:** Química
- **Nivell educatiu:** 3r d'ESO
- **Temàtica:** Separació de mescles
- **Referència tècnica:** [Codi](games/recycle-factory/game.js).
- **Esforç orientatiu d'adaptació:** Alt. Exemple: Tractament d'aigües, selecció de processos tècnics.
- **Bucle:** arriba un lot amb una mescla i un objectiu de recuperació; es tria una de sis màquines, es rep una explicació i, si escau, es mostra l'animació del procés. Es continua manualment amb el lot o l'etapa següent. Tecles 1–6 i botons amb informació.
- **Progressió actual:** nivell 1 imant, filtre i garbell; 2 hi afegeix decantació; 3 inclou les sis tècniques; 4 i 5 plantegen processos de dues o tres operacions, amb rutes alternatives quan són vàlides. Cinc nivells, 5.000 punts. Un lot resolt sense errors val 100 punts; una tria incorrecta no resta puntuació ni causa GAME OVER. En lots multietapa es pot reintentar l'etapa, però el lot ja no puntua si s'ha comès un error.
- **Reutilitzar:** selecció d'eines, explicació contextual, passos, estats d'un lot, animació i validació de rutes.
- **Canviar:** `machines` (identificador, icona, nom, mètode), `cases` (situació, objectiu, màquina, categoria, explicació, representació), `recipes`, `sprites` i les regles de `makeMulti`, `answerMulti`, `animateProcess` i `refill`. Definir les operacions vàlides i l'estat que queda després de cadascuna; no donar per fet que existeix un únic ordre correcte.
- **Petició docent d'exemple:** «Un Recycle Factory sobre les etapes de potabilització per a 2n d'ESO, amb eines i processos encadenats».

### Element Beat — associació A → B en moviment

- **Família:** Reconeixement i associació
- **Mecànica:** Associació rítmica
- **Ciència:** Química
- **Nivell educatiu:** 3r d'ESO
- **Temàtica:** Taula periòdica
- **Referència tècnica:** [Codi](games/element-beat/game.js).
- **Esforç orientatiu d'adaptació:** Baix. Exemple: Nom de l'orgànul → funció curta.
- **Bucle:** baixen noms per quatre carrils; quatre botons mostren símbols, i cal prémer el corresponent quan alguna part de la nota se solapa amb la zona d'encert (el cartell adopta el color verd). El gest amb punter es registra en prémer, sense esperar el clic d'alliberament. Una resposta fora de temps o una nota perduda compta com a error. Es pot fer servir el teclat 1–4 o els botons.
- **Progressió actual:** banc ordenat de 94 parelles; els nivells fan servir les primeres 10, 20, 40, 65 i 94 parelles. Al nivell 1 el carril coincideix amb el botó; després es pot desconnectar. Augmenten les velocitats i la freqüència d'aparició. Ponderació extra dels ítems perduts, pausa manual i automàtica en ocultar la pestanya. Cinc nivells; fi als 5.000 punts o amb 7 errors consecutius.
- **Reutilitzar:** quatre opcions actives, zona temporal d'encert, carrils, pausa, ponderació d'ítems difícils i teclat.
- **Canviar:** `elements` és una llista de parelles [resposta, estímul]; adaptar `limits` al nombre real de parelles (almenys quatre respostes diferents en cada pool), `speeds`, textos, `pick`, `setSlot` i `add` si canvia el tipus de contingut. Garantir correspondència inequívoca; textos breus i velocitat adequada.
- **Exemple:** «Un Element Beat amb símbols de magnituds i noms per a 2n d'ESO».

### Element Beat Redux — associació B → A en moviment

- **Família:** Reconeixement i associació
- **Mecànica:** Associació rítmica
- **Ciència:** Química
- **Nivell educatiu:** 3r d'ESO
- **Temàtica:** Taula periòdica
- **Referència tècnica:** [Codi](games/element-beat-redux/game.js).
- **Esforç orientatiu d'adaptació:** Baix. Exemple: Funció curta → orgànul.
- **Bucle i progressió:** mateixa estructura, cinc nivells i 7 errors consecutius com a Element Beat, amb la mateixa validació del solapament i del gest de punter, però baixen els símbols i els botons mostren els noms. Les dificultats de lectura poden ser diferents malgrat compartir parelles.
- **Reutilitzar:** el patró d'associació temporal en sentit invers; també permet crear dues versions complementàries.
- **Canviar:** `elements`, `limits`, `setSlot`, `add`, textos i amplada de botons. Actualment les dues versions dupliquen el banc i la lògica: si s'extreu un motor comú, provar les dues direccions i conservar els identificadors de rècord.
- **Exemple:** «Un Element Beat Redux amb la descripció d'una unitat i el seu símbol, en la direcció inversa a l'anterior».

### Element Pop — selecció de dianes emergents

- **Família:** Reconeixement i associació
- **Mecànica:** Selecció de dianes emergents
- **Ciència:** Química
- **Nivell educatiu:** 3r d'ESO
- **Temàtica:** Taula periòdica
- **Referència tècnica:** [motor](games/element-pop/engine.js), [banc i configuració](games/element-pop/content.js), [adaptador visual](games/element-pop/game.js).
- **Esforç orientatiu d'adaptació:** Baix. El motor és independent del DOM i del contingut concret. La representació i l'adaptador són propis d'aquest joc.
- **Bucle:** es demana el nom d'un element i apareixen talps amb símbols químics en sis forats. Cal seleccionar només els correctes, abans que s'amaguin. Amb ratolí o tacte, es registra el gest en prémer i es valida la identitat de la diana visible, sense duplicar-lo en deixar anar. Un encert suma 100 punts i reinicia els errors; un distractor seleccionat o un talp correcte que caduca és un error; deixar passar un distractor o clicar un forat buit no penalitza. Fi amb tres errors consecutius o 5.000 punts, rècord local.
- **Progressió actual:** cinc nivells i un element nou cada 1.000 punts; es retiren les dianes de l'objectiu anterior sense penalització. Banc de 10, 20, 40, 65 i 94 elements (mateix ordre que Element Beat). Les dianes correctes representen respectivament el 75%, 60%, 50%, 35% i 20% dels lots aleatoris de 20 aparicions (15, 12, 10, 7 i 4); si el nivell acaba abans d'esgotar el lot, la proporció observada pot variar. Temps visible de 4, 3,4, 2,8, 2,3 i 1,9 s; intervals d'aparició d'1,1, 1, 0,9, 0,8 i 0,7 s. A partir del tercer nivell es prioritzen distractors semblants quan n'hi ha.
- **Reutilitzar:** motor de posicions lliures, temps de visibilitat, lots equilibrats, selecció i caducitat, puntuació, errors, nivell, pausa i reinici. El motor rep una configuració, un banc d'ítems i una funció opcional de distractors.
- **Canviar:** les parelles `{value,name}` i els paràmetres de `content.js`, la funció `distractor`, els textos, les icones i la retroacció de l'adaptador a `game.js`. Si una pregunta admet múltiples respostes correctes diferents, cal adaptar el generador i la classificació de dianes: aquesta versió fa servir una única parella correcta per objectiu.
- **Accessibilitat:** nom de l'element ressaltat, símbols llegibles, sis botons numerats (clic, tacte o tecles 1–6), pausa manual i automàtica en ocultar la pestanya, so opcional, respecte a moviment reduït.
- **Exemple:** «Un Element Pop que demani el nom d'una roca i mostri diferents fotografies o noms en dianes emergents». Adaptar el tipus d'ítem i l'art amb criteris curriculars.
- **Proves i limitacions:** proves automatitzades del motor i de regressió del catàleg; miniatura SVG renderitzada. No s'ha pogut iniciar el navegador local per a la comprovació interactiva independent. El professorat ha valorat favorablement les dues versions i ha autoritzat la publicació el 18 de desembre de 2026.

### Element Pop Redux — selecció de dianes emergents en sentit invers

- **Família:** Reconeixement i associació
- **Mecànica:** Selecció de dianes emergents
- **Ciència:** Química
- **Nivell educatiu:** 3r d'ESO
- **Temàtica:** Taula periòdica
- **Joc base:** [Element Pop](games/element-pop/index.html).
- **Referència tècnica:** [Configuració de la variant](games/element-pop-redux/game.js), [banc i paràmetres compartits](games/element-pop/content.js), [motor compartit](games/element-pop/engine.js) i [adaptador visual compartit](games/element-pop/game.js).
- **Bucle:** es demana un símbol químic i els talps porten el nom de l'element; se seleccionen només els noms correctes. Mateix banc, sis forats, percentatges, nivells, temps i regles d'Element Pop. Rècord local independent amb identificador `element-pop-redux`.
- **Què canvia:** direcció de la correspondència, enunciat, instruccions i retroacció quan caduca una resposta correcta. Cartells més amples i lletra adaptada per llegir els noms complets, també a la miniatura.
- **Reutilitzar:** es conserva el motor, banc, configuració de nivells, adaptador i estil base, sense duplicar la lògica. L'opció `reverse` de `ElementPopVariant` intercanvia la pregunta i les dianes; si una nova temàtica exigeix altres tipus d'ítems o més d'una resposta vàlida cal adaptar el motor.
- **Accessibilitat:** mateixos controls, pauses, ressaltat semàntic, so opcional i moviment reduït; les etiquetes accessibles també mostren noms. Es manté inicialment la mateixa temporització, encara que la lectura dels noms pot requerir més temps.
- **Exemple d'adaptació:** «Un Element Pop Redux que mostri el símbol d'una magnitud i demani el nom de la magnitud».
- **Proves i limitacions:** prova automatitzada del motor i de les dues direccions de l'adaptador amb un DOM simulat, incloent-hi el gest iniciat just abans d'una caducitat i el clic posterior. El professorat ha valorat favorablement les dues versions i ha autoritzat la publicació el 18 de desembre de 2026. La comprovació automatitzada no substitueix una prova visual al navegador.

### Conductivity Connect — connexió de classificació (molts-a-un)

- **Família:** Reconeixement i associació
- **Mecànica:** Connexió de classificació
- **Ciència:** Tecnologia
- **Nivell educatiu:** 2n d'ESO
- **Temàtica:** Conductivitat elèctrica
- **Referència tècnica:** [banc i paràmetres](games/conductivity-connect/content.js), [motor](games/conductivity-connect/engine.js), [adaptador visual](games/conductivity-connect/game.js).
- **Bucle:** es connecta cada material amb una categoria, conductors o aïllants, arrossegant una línia del material a la categoria o fent dos clics (també amb teclat). La connexió correcta queda fixada i suma 100 punts; una d'incorrecta no queda fixada i suma un error consecutiu. Es pot rectificar sense penalització si el gest acaba fora de la categoria. L'encert reinicia els errors; fi amb tres errors consecutius o 5.000 punts, rècord local. Sense límit de temps.
- **Progressió actual:** cinc nivells; lots de fins a 4, 6, 6, 8 i 10 materials. En arribar al llindar de 1.000 punts del nivell, l'últim lot pot ser més curt. Es prioritzen els materials nous; cada lot conté les dues categories i s'eviten repeticions dins del nivell si el banc ho permet. Grafit garantit al primer lot del quart nivell.
- **Model científic:** 31 mostres sòlides i seques, 25 °C i tensió aplicada fins a 30 V. Classificació qualitativa simplificada: metalls i grafit com a conductors, materials aïllants convencionals sense additius conductors. No representa una mesura de conductivitat, un llindar universal ni una garantia de seguretat elèctrica. S'exclouen dissolucions, semiconductors i mostres humides.
- **Reutilitzar:** motor independent del DOM, configuració de nivells i banc, categories amb múltiples connexions, generació de lots equilibrats, validació immediata, visualització de línies, puntuació i errors.
- **Canviar:** les categories i ítems `{id,name,category,minLevel,reason?}`, la mida dels lots, enunciat, colors i retroacció. No és encara un motor de parelles amb exclusivitat un-a-un ni de diverses categories vàlides per ítem.
- **Accessibilitat:** paraula clau ressaltada, contrast de categories, text i marca de connexió, botons accessibles per teclat, alternativa sense arrossegament, so opcional i absència de cronòmetre.
- **Exemple:** «Un Conductivity Connect per classificar les substàncies en simples i compostes», substituint el banc, els dos grups i el text.
- **Proves i limitacions:** prova automatitzada del motor i de l'adaptador amb DOM simulat; revisió de miniatura SVG. La docent ha validat el joc i autoritzat la publicació a main amb la nova categoria Tecnologia el 18 de desembre de 2026. La comprovació automatitzada no substitueix una prova visual independent al navegador.

### Density Lab — predicció quantitativa amb simulació visual

- **Família:** Experimentació i raonament
- **Mecànica:** Predicció experimental
- **Ciència:** Física
- **Nivell educatiu:** 3r d'ESO
- **Temàtica:** Densitat i flotabilitat
- **Referència tècnica:** [Codi](games/density-lab/game.js).
- **Esforç orientatiu d'adaptació:** Mitjà. Exemple: Predicció de moviment segons forces.
- **Bucle:** es mostren dades de l'objecte i del líquid; es calcula o compara la densitat, es tria què passarà o en quin líquid passarà, i es veu el resultat al dipòsit amb explicació numèrica. Botons o tecles 1–3.
- **Progressió actual:** nivell 1 aigua, el 25 % dels reptes exigeixen càlcul; 2 diferents líquids, el 50 % exigeixen càlcul; 3 en endavant tots. Nivell 4 tria de líquid; 5 alterna predicció i tria, inclou equilibri i converteix les dades de massa/volum a kg/L. Cinc nivells, +100 per resposta correcta, 3 errors consecutius; una resposta tanca el repte.
- **Reutilitzar:** generador de dades, càlcul abans de decidir, comparació d'opcions, animació del resultat i explicació.
- **Canviar:** `liquids`, `outcome`, `labels`, generació a `newRound`, `respond`, unitats i `tank`. Les densitats internes són enters centesimats; no extrapolar aquesta escala a altres magnituds. Definir marges i evitar arrodoniments que alterin la resposta.
- **Exemple:** «Un Density Lab que, donades dues forces sobre un cos, demani predir el sentit de l'acceleració, amb diagrama de forces».

### Atom Builder — muntatge per quantitats de components

- **Família:** Construcció
- **Mecànica:** Construcció quantitativa
- **Ciència:** Química
- **Nivell educatiu:** 3r d'ESO
- **Temàtica:** Estructura atòmica
- **Referència tècnica:** [Codi](games/atom-builder/game.js).
- **Esforç orientatiu d'adaptació:** Mitjà. Exemple: Composició de molècules amb fitxes d'àtoms.
- **Bucle:** es dona un objectiu amb dades; s'afegeixen o retiren tres tipus de partícules amb +/− i el model SVG s'actualitza. Es pot buidar i rectificar sense penalització abans de comprovar. La resposta es valida com un vector de quantitats.
- **Progressió actual:** primer nivell H–Ne neutres amb un isòtop per element; segon H–Ar amb isòtops; tercer incorpora ions del banc. Tres nivells, 3.000 punts, la partida acaba amb 3 comprovacions errònies consecutives. Un encert reinicia errors i bloqueja el model fins que se'n demana un de nou.
- **Reutilitzar:** model incremental amb recompte, controls, límits, estat editable, comprovació global i retroacció per component.
- **Canviar:** `elements`, `types`, `newRound`, `draw` i el vector esperat de `check` (actualment [Z, A−Z, Z−q]). Les capacitats i el model de capes actuals són específics; no reutilitzar-los per a sistemes més grans sense redissenyar-los.
- **Exemple:** «Un Atom Builder per construir una molècula amb la quantitat correcta de cada tipus d'àtom».

### Atom Builder Redux — distribució en caselles amb restriccions

- **Família:** Construcció
- **Mecànica:** Distribució amb restriccions
- **Ciència:** Química
- **Nivell educatiu:** 3r d'ESO
- **Temàtica:** Configuració electrònica
- **Referència tècnica:** [Codi](games/atom-builder-redux/game.js).
- **Esforç orientatiu d'adaptació:** Alt. Exemple: Distribució de dades en registres, ocupació de places amb regles.
- **Bucle:** es distribueixen electrons activant o desactivant fletxes individuals. Es mostra el recompte i es comprova el conjunt; el model és editable fins que s'encerta.
- **Progressió actual:** H–Ne neutres, després H–Ar neutres, finalment ions del banc; tres nivells, 3.000 punts i 3 errors consecutius. Es mostren 1s, 2s, 2p, 3s, 3p, 4s, 3d i 4p, encara que els objectius actuals no requereixin ocupar tots els subnivells. La validació comprova capacitat, ordre d'ompliment i ocupació amb espins coherents segons el model escolar.
- **Reutilitzar:** tauler agrupat, caselles amb estats, recompte, capacitats, regles de distribució i comprovació amb diagnòstic.
- **Canviar:** `groups`, `state`, generació de botons, `elements`, `newRound`, sobretot `validate` i la notació de la solució. En ampliar química a elements nous, revisar excepcions i ions, no aplicar automàticament la regla actual.
- **Exemple:** «Un joc de caselles inspirat en Atom Builder Redux per distribuir valors en registres limitats, amb regles de capacitat i ocupació».

### Formula Factory — seleccionar components i quantitats

- **Família:** Construcció
- **Mecànica:** Construcció combinatòria
- **Ciència:** Química
- **Nivell educatiu:** 3r d'ESO
- **Temàtica:** Formulació
- **Referència tècnica:** [Codi](games/formula-factory/game.js) i [banc compartit](games/formula-factory/compounds.js).
- **Esforç orientatiu d'adaptació:** Mitjà. Exemple: Construcció d'una fórmula o combinació de peces.
- **Bucle:** es dona un nom; es trien dos elements diferents de la taula interactiva, en ordre, i se n'ajusten els subíndexs (1–8). Es previsualitza la fórmula. Comprovar valida tant la identitat i l'ordre com la quantitat.
- **Progressió actual:** cinc nivells segons el camp `level` del banc (nivell 5: tot el banc); alterna Stock i prefixos multiplicadors. +100 per compost correcte, 3 errors consecutius, resposta editable si encara no s'ha encertat o acabat la partida.
- **Reutilitzar:** selecció de peces d'un panell de referència, slots ordenats, controls de quantitat, previsualització i comprovació.
- **Canviar:** `FQ_ELEMENTS` (símbol, nom, fila, columna, estats), `FQ_COMPOUNDS` (elements `a,b`, quantitats `x,y`, estats `p,q`, noms `stock,systematic`, nivell), renderització de la taula, `formula`, `round` i validació. No modificar el banc compartit si l'adaptació tracta una altra temàtica; crear-ne un de propi.
- **Exemple:** «Un Formula Factory on l'alumne triï components i quantitats d'una combinació de peces indicada».

### Formula Factory Redux — selecció múltiple clàssica

- **Família:** Reconeixement i associació
- **Mecànica:** Selecció múltiple
- **Ciència:** Química
- **Nivell educatiu:** 3r d'ESO
- **Temàtica:** Formulació
- **Referència tècnica:** [Codi](games/formula-factory-redux/game.js) i [banc compartit](games/formula-factory/compounds.js).
- **Esforç orientatiu d'adaptació:** Baix. Exemple: Identificació de minerals a partir de pistes.
- **Bucle:** es presenta una fórmula i quatre noms; s'escull amb el ratolí o les tecles 1–4. Es destaca la resposta correcta i es dona una explicació. Una resposta tanca el repte.
- **Progressió actual:** cinc nivells basats en el camp `level` (cinquè, tot el banc); alternança Stock i sistemàtica; distractors prioritzats per similitud (mateixos elements primer). +100 per encert, 3 errors consecutius.
- **Reutilitzar:** pregunta i quatre opcions barrejades, distractors plausibles, un únic encert, retroacció explicativa i progressió de banc.
- **Canviar:** `db`, `formula`, pregunta i generació d'opcions a `round`, i explicació/validació a `answer`. Proposta de dades per a nous jocs: id, enunciat, resposta, tres distractors diferents, explicació i nivell. Assegurar que no hi ha sinònims que també serien correctes.
- **Exemple:** «Un Formula Factory Redux sobre identificació de roques a partir de descripcions, per a 1r d'ESO».

### Molecule Detective — cerca d'objectes que compleixen un criteri

- **Família:** Reconeixement i associació
- **Mecànica:** Cerca visual dinàmica
- **Ciència:** Química
- **Nivell educatiu:** 3r d'ESO
- **Temàtica:** Molècules
- **Referència tècnica:** [Codi](games/molecule-detective/game.js).
- **Esforç orientatiu d'adaptació:** Mitjà. Exemple: Cerca de tipus cel·lulars o microorganismes.
- **Bucle:** hi ha molts objectes animats; la missió demana localitzar totes les instàncies d'un tipus o categoria. Es poden seleccionar amb clic o focus i Retorn/espai. Els objectes trobats queden marcats; el comptador mostra trobats/necessaris i cada selecció correcta suma 100 punts.
- **Progressió actual:** 15, 20, 30, 40 o 50 molècules, amb 4 a 12 tipus, més velocitat i mida menor als nivells alts. Alterna nom, fórmula i substància simple/composta; cada missió té entre 3 i 6 objectius habitualment, limitada pels punts restants del nivell. Pausa i moviment reduït. Cinc nivells i 3 errors consecutius.
- **Reutilitzar:** escena SVG amb objectes repetits, moviment i col·lisions, predicat de selecció, recompte d'objectius, progressió de densitat i pausa.
- **Canviar:** `atoms`, `models` (identitat, etiqueta, representació, categoria), `configs`, generador i predicat a `round`, dibuix i llegenda. No generar reptes sense objectius o sense distractors; dimensionar objectes i zones de selecció sense exigir només discriminació de color.
- **Exemple:** «Un Molecule Detective de microorganismes on calgui trobar els del grup indicat».

### Formula Builder — ordenar peces per construir una resposta

- **Família:** Construcció
- **Mecànica:** Construcció seqüencial
- **Ciència:** Química
- **Nivell educatiu:** 3r d'ESO
- **Temàtica:** Formulació
- **Referència tècnica:** [Codi](games/formula-builder/game.js) i [banc compartit](games/formula-factory/compounds.js).
- **Esforç orientatiu d'adaptació:** Mitjà. Exemple: Ordenació de les fases de la mitosi.
- **Bucle:** es presenta una fórmula; cal arrossegar o seleccionar fragments del nom en ordre. Es mostra una previsualització i es pot retirar, reordenar o buidar abans de comprovar.
- **Progressió actual:** nivell 1 totes les peces són necessàries, nivell 2 dos distractors, a partir del 3 alterna Stock i sistemàtica; es demanen 2, 4 i 6 distractors als nivells 3, 4 i 5 (si n'hi ha prou al banc). Cinc nivells i 3 errors consecutius; compara la seqüència exacta de fragments. La progressió es basa en nombre de distractors i nomenclatura, no en el camp `level` del banc.
- **Reutilitzar:** banc i zona de muntatge, identificador únic per fragment, arrossegament, clic alternatiu, ordre, previsualització i comprovació.
- **Canviar:** `split` i `compose` (actualment específics de la morfologia química), `round`, distractors i comprovació. Per a una seqüència científica, introduir explícitament els passos i les solucions vàlides; si hi pot haver més d'un ordre correcte, no exigir una sola seqüència.
- **Exemple:** «Un Formula Builder per ordenar les fases de la mitosi, amb distraccions a partir del segon nivell».

### Cell Builder — muntar un model situant peces manualment

- **Família:** Construcció
- **Mecànica:** Construcció espacial
- **Ciència:** Biologia
- **Nivell educatiu:** 1r d'ESO
- **Temàtica:** La cèl·lula
- **Referència tècnica:** [Codi](games/cell-builder/game.js) i [banc compartit](shared/cells.js).
- **Esforç orientatiu d'adaptació:** Alt. Exemple: Aparell digestiu, parts d'una flor.
- **Bucle:** es demana una cèl·lula animal, vegetal o bacteriana; es tria una peça i se'n determina la posició sobre el dibuix. Es valida pertinença i posició (interior, perímetre, reticle prop del nucli), i s'explica la funció. Es pot arrossegar o seleccionar i fer clic; el teclat permet moure el cursor amb fletxes i col·locar amb Retorn/espai. Peces internes ja posades es poden reubicar sense punts.
- **Progressió actual:** nivell 1 part del model ja és construït i hi ha guies; 2 model buit i només peces correctes; 3 distractors; 4 identificació per dibuix; 5 identificació per funció. Cinc nivells; +100 per peça nova encertada, 3 errors consecutius. S'atura quan es completa el model o se supera un llindar de nivell.
- **Reutilitzar:** banc de peces, selecció i col·locació, coordenades SVG, zones vàlides, model que creix, guies, validació de pertinença/posició i retroacció.
- **Canviar:** `SACells` conté id, nom, funció, tipus compatibles i SVG; cal un banc nou per a altres temes. `types`, `names`, `defaults`, `draw`, `mission` i `add` codifiquen la geometria i les regles cel·lulars. Validar les zones reals, permetre alternatives científicament correctes i preparar una alternativa a l'arrossegament.
- **Exemple:** «Un Cell Builder sobre el sistema digestiu, situant els òrgans al model, per a 3r d'ESO».

### Cell Builder Redux — cinta d'acceptació/rebuig i construcció progressiva

- **Família:** Reconeixement i associació
- **Mecànica:** Classificació dinàmica
- **Ciència:** Biologia
- **Nivell educatiu:** 1r d'ESO
- **Temàtica:** La cèl·lula
- **Referència tècnica:** [Codi](games/cell-builder-redux/game.js) i [banc compartit](shared/cells.js).
- **Esforç orientatiu d'adaptació:** Mitjà. Exemple: Selecció de materials per a un objecte.
- **Bucle:** passa una peça; cal decidir si s'incorpora a la cèl·lula o es descarta perquè no hi pertany o ja s'ha incorporat. Una decisió correcta dona punts, inclòs un descart correcte; les necessàries s'afegeixen al model automàticament. Botons o tecles A/D, pausa.
- **Progressió actual:** temps per peça 9, 7,5, 6, 5 i 4,5 s. Nivells 1–2 dibuix i nom; 3–4 dibuix; 5 funció. Cinc nivells, 3 errors consecutius, temps esgotat compta com a error. El moviment reduït manté la peça quieta, però conserva el temps; pausa el còmput quan la pestanya no és visible.
- **Reutilitzar:** generador d'ítems vàlids i distractors, classificació binària temporal, comprovació de duplicats, resultat acumulat i pausa.
- **Canviar:** `SACells` o banc equivalent, `types`, `names`, `pos`, `draw`, `newCell`, `nextPiece` i `answer`; ajustar `dur` i preveure què passa quan no resten ítems vàlids o distractors. Definir si un duplicat és un descart correcte en el nou tema.
- **Exemple:** «Un Cell Builder Redux per seleccionar les peces necessàries per muntar un circuit senzill».

### Mohs Lab — experimentar per deduir una propietat desconeguda

- **Família:** Experimentació i raonament
- **Mecànica:** Experimentació i deducció
- **Ciència:** Geologia
- **Nivell educatiu:** 1r d'ESO
- **Temàtica:** Minerals i escala de Mohs
- **Referència tècnica:** [Codi](games/mohs-lab/game.js).
- **Esforç orientatiu d'adaptació:** Alt. Exemple: Identificació de materials segons propietats.
- **Bucle:** es presenta una mostra desconeguda, amb eines i minerals de referència de valors coneguts. Es frega amb el punter (arrossegament i recorregut mínim sobre la mostra) o es tria eina i mostra amb clic. El simulador indica què ratlla què o si la prova no és concloent i en registra el resultat. L'alumne extreu una conclusió i la comprova.
- **Progressió actual:** nivell 1 duresa numèrica i escala visible; 2 duresa numèrica sense la llista completa de l'escala; 3 mineral de referència; 4 ordenar tres mostres de menor a major duresa; 5 identificar una referència amb un màxim de quatre proves. Les proves no resten puntuació; només l'error en la conclusió computa. Cinc nivells, +100 per conclusió correcta, 3 errors consecutius.
- **Reutilitzar:** mostres ocultes, eines de diagnòstic, interacció de fregament o tria, registre de resultats, pressupost de proves i conclusió diferida.
- **Canviar:** `names`, `tools`, `refs`, `art`, `toolArt`, `round`, `test`, `check` i el model de resultats. La duresa és una escala ordinal i la comparació actual és una simplificació; altres experiments poden tenir resultats categòrics, intervals, incertesa o proves no concloents. Verificar que la conclusió es pot deduir amb el pressupost de proves.
- **Exemple:** «Un Mohs Lab per investigar propietats de materials (magnetisme, conductivitat, flotabilitat...) i identificar la mostra a partir d'evidències».

### Música opcional als jocs temporitzats (18/12/2026)

Element Beat i Redux reprodueixen un arranjament MIDI de l'Himne a l'alegria (Beethoven); Element Pop i Redux, A la sala del rei de la muntanya (Grieg). Música de fons opcional, sense sincronització amb les dianes ni alteració de la puntuació. `shared/music.js` és un motor reutilitzable i independent de `shared/audio.js`; els controls de volum i les preferències també són independents. Els MIDI i les fonts es documenten a [assets/music/README.md](assets/music/README.md). Música desactivada per defecte, només durant la partida. Proves de motor i integració automatitzades amb simulació; pendent la comprovació auditiva al navegador.

### Navegació i final de partida (18/12/2026)

Tots els jocs integren `shared/session.js`. En sortir amb la fletxa Menú principal es desa la puntuació acumulada si supera el millor rècord del joc (emmagatzemat al mateix navegador). En completar tots els nivells es mostra un diàleg «Enhorabona!» amb la puntuació final; en tancar-lo amb el botó, la creu o Esc, es torna a la portada. En perdre es conserva el GAME OVER i la possibilitat de tornar a jugar. No es recupera la partida ni es reinicien els rècords existents. Recycle Factory mostra el diàleg després de l'animació de l'últim lot. La prova automatitzada de sessió simula el DOM; resta comprovar la presentació al navegador.

### Correcció de temporització i puntuació (18/12/2026)

A partir del retorn de l'alumnat, els dos Element Beat i els dos Element Pop empren `shared/timed-input.js`: el gest de punter compta en prémer i el clic derivat no es torna a processar. Els Beat comparteixen la mateixa condició per a la indicació verda i l'encert (solapament del cartell amb la franja), i donen retroacció explícita quan es prem massa aviat o tard. Els Pop comproven la identitat del talp que s'està mostrant. El so opcional no pot interrompre la puntuació. Es mantenen les velocitats, els punts i els límits d'errors. Proves de regressió automatitzades amb DOM simulat; pendent validar la interacció al navegador amb el professorat.

## 3. Com demanar un joc nou sense programar

Una docent pot escriure una petició com:

> Fes-me un minijoc com el Formula Builder de Science Arcade, però per ordenar les fases del cicle de l'aigua a 1r d'ESO. Vull tres nivells: al primer totes les peces correctes, al segon distractors i al tercer preguntes amb descripcions en comptes dels noms. Utilitza l'estil visual actual i conserva el sistema de retroacció i errors, adaptant-lo al nivell.

Si no té totes les decisions preses, pot indicar només el joc de referència, la temàtica i el curs. L'assistent revisarà el codi i proposarà les opcions pendents abans d'implementar-les.

| Informació | Què cal indicar |
| --- | --- |
| Família | Grup de mecàniques, si es coneix |
| Mecànica | Nom del joc de referència o patró desitjat |
| Ciència | Física, química, biologia, geologia o tecnologia |
| Nivell educatiu | Curs destinatari (p. ex., 1r d'ESO) |
| Temàtica | Contingut curricular (p. ex., la cèl·lula) |
| Objectiu | Què ha de saber fer l'alumnat en acabar |
| Contingut | Conceptes, llista, apunts o imatge de referència; què no cal incloure |
| Progressió | Nombre de nivells i canvis de dificultat, si es coneixen |
| Validació | Respostes vàlides, errors, excepcions i retroacció |
| Publicació | Primer a develop per a prova docent; main només amb autorització explícita |

## 4. Guia breu d'adaptació tècnica (assistents i desenvolupadors)

**Estat actual:** els jocs són implementacions HTML/CSS/JS independents amb lògica i contingut sovint barrejats dins `game.js`. No hi ha encara un motor universal ni una eina que generi tots els jocs a partir d'una configuració. Les fitxes descriuen patrons reutilitzables reals; no prometen una conversió automàtica sense codi.

1. Llegiu [AGENTS.md](AGENTS.md), [CONTRIBUTING.md](CONTRIBUTING.md), [DESIGN.md](DESIGN.md) i [PEDAGOGY.md](PEDAGOGY.md). Escolliu la fitxa i inspeccioneu l'HTML, el JS, el CSS i les dependències del joc base.
2. Proposeu la mecànica adaptada, el banc, els exemples de cada nivell i les regles d'encert/error; demaneu validació docent per a decisions curriculars. No deduïu el nivell de dificultat només de l'edat.
3. En una carpeta nova `games/<id-nou>/`, reutilitzeu les parts del patró que siguin adequades; no canvieu el joc original ni els bancs compartits per adaptar un tema aliè. Manteniu l'identificador de rècord nou i independent.
4. En jocs nous, procureu separar la lògica (generació, interacció, temporització, validació) del contingut (banc de dades), de la configuració (nivells, regles de puntuació, velocitat) i de la representació. Es poden usar fitxers JS de dades carregats abans de `game.js` perquè el web continuï funcionant sense servidor. És una pauta per a noves implementacions/refactoritzacions, no una descripció de l'arquitectura de tots els jocs existents.
5. Conserveu la identitat Corporate Memphis i els recursos compartits: `shared/styles.css`, `shared/memphis-game.css`, [scores.js](shared/scores.js) (FQScores), [session.js](shared/session.js) (FQSession), [audio.js](shared/audio.js) (FQAudio), [keywords.js](shared/keywords.js) i [catalog.js](shared/catalog.js) (FQ_GAMES). Respecteu l'ordre de CSS, les rutes relatives i la fletxa Menú principal; afegiu miniatura i fitxa al catàleg.
6. Comproveu banc suficient a cada nivell, preguntes inequívocament resolubles, distractors diferents, respostes acceptables alternatives, progressió, reinici, errors consecutius, rècord, so, navegació, controls amb ratolí/teclat i ús amb tauleta. Executeu les proves existents i afegiu-ne del nou joc quan sigui viable; després cal prova real i validació docent abans de main.
7. Actualitzeu aquest catàleg: afegiu una entrada a l'índex i una fitxa individual amb les cinc classificacions per a cada joc nou, també si és una variant. Si la mecànica és nova, afegiu-la al vocabulari; si és una variant, enllaceu el joc base, indiqueu què canvia i eviteu duplicar la documentació comuna.

### Plantilla per documentar futurs jocs

- **Nom / id / enllaç al codi.**
- **Família:** una de les famílies definides o una nova de justificada.
- **Mecànica:** nom del patró reutilitzable (nou o existent).
- **Ciència:** física, química, biologia, geologia o tecnologia.
- **Nivell educatiu:** curs destinatari.
- **Temàtica:** contingut curricular treballat.
- **Joc base:** si és una variant, enllaç al joc de referència.
- **Bucle:** enunciat → acció → validació → retroacció → repte següent.
- **Progressió i regles:** nivells, temps, errors, puntuació, final i reinici.
- **Reutilitzar:** parts genèriques del patró.
- **Canviar:** fitxers, dades, configuració, funcions de validació i dibuix dependents del tema.
- **Accessibilitat:** controls alternatius, pausa, lectura, paraules clau.
- **Exemple d'adaptació docent.**
- **Proves i limitacions:** què s'ha comprovat i què encara necessita validació.

## 5. Evolució recomanada

Crear primer mecàniques que avui no estan cobertes (per exemple, connexions entre parelles o xarxes, laberints de decisions, etiquetatge d'imatges, gestió de recursos). Abans d'extreure un motor genèric, convé provar cada patró amb almenys dues temàtiques diferents: així es distingeixen les parts comunes de les regles científiques específiques. No cal refactoritzar en bloc els 13 jocs ja validats.



### Transmission Lab — ajust de transmissions mecàniques

- **Família:** Resolució de processos
- **Mecànica:** Ajust de transmissions
- **Ciència:** Tecnologia
- **Nivell educatiu:** 3r d'ESO
- **Temàtica:** Mecanismes i transmissions
- **Referència tècnica:** [Motor](games/transmission-lab/engine.js) i [interfície](games/transmission-lab/game.js).
- **Esforç orientatiu d'adaptació:** Mitjà; requereix adaptar el model físic i la representació.
- **Bucle:** s'indica velocitat motriu i velocitat o relació final; l'alumne tria una peça intercanviable i comprova el resultat. +100 punts per encert, tres errors consecutius abans de GAME OVER, cinc nivells de 1000 punts cadascun.
- **Progressió:** nivell 1 i 2 amb dues rodes; nivell 3 amb roda intermèdia; nivells 4 i 5 amb dues etapes i quatre rodes. Engranatges, politges i cadena seleccionats a l'atzar. La representació és esquemàtica i no està dibuixada a escala; els reptes són de velocitat ideal, sense lliscament ni pèrdues.
- **Reutilitzar:** formulació de reptes amb canvi de peça, validació numèrica i visualització del mecanisme.
- **Canviar:** banc de peces, sentit de gir i model cinemàtic de cada tipus de transmissió segons currículum.
- **Limitacions i proves pendents:** verificar l'aspecte i les animacions amb navegador real, l'adequació per a 1366×768, la navegació de teclat i la geometria dels trens de politges/cadenes. El prototip independent es reconstrueix per a l'arquitectura estàtica, no és una exportació bit a bit.

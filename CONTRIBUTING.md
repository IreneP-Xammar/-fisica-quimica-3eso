# Contribuir a Science Arcade

## Flux de treball
1. Obtenir accés al repositori amb el compte propi.
2. Treballar a develop o en una branca específica creada a partir de develop, mai directament a main. L'estil oficial és Corporate Memphis (DESIGN.md); retro és només l'arxiu històric.
3. Crear games/<identificador>/ amb index.html, style.css, game.js i thumbnail.svg.
4. Afegir el joc a shared/catalog.js amb id únic, title, category, course, topic, description, thumbnail i url.
5. Provar localment obrint index.html del repositori descomprimit. Comprovar també el joc a GitHub Pages després de publicar.
6. Revisar contingut científic, llengua, puntuació, navegació, teclat i pantalla completa de joc. Obrir una pull request i fusionar només després de validació.

## Arquitectura
HTML, CSS i JavaScript estàtics, sense servidor ni dependències obligatòries. shared/styles.css conté la base; shared/memphis-game.css el kit de joc, shared/memphis-home.css el del catàleg i shared/memphis-remaining.css les adaptacions dels jocs existents. Consulteu DESIGN.md per a l'ordre dels fulls d'estil; shared/home.js gestiona el catàleg; shared/scores.js els rècords locals; shared/session.js la sortida al menú i el diàleg de victòria; shared/audio.js el so. Conservar els identificadors FQ_GAMES, FQScores i FQAudio i les claus de localStorage per compatibilitat. Fer servir rutes relatives. No incorporar dades personals de l'alumnat ni credencials.

Categories: fisica, quimica, biologia, geologia, tecnologia. Assignar curs i contingut segons validació docent. La transferència del repositori pot canviar l'adreça de Pages: comprovar els enllaços després de transferir-lo. No pressuposeu una llicència de reutilització externa si no s'ha aprovat.

En tots els jocs, carregar `shared/session.js` després de `shared/scores.js` i abans de l'adaptador. Registrar `FQSession.bind(id, () => score)` amb la puntuació real del motor (getter), i invocar `FQSession.complete(id, score)` només quan es completen tots els nivells, després de desar el rècord. El botó Menú principal conserva el rècord màxim local de la partida en curs; sortir amb zero punts no crea cap rècord nou. El diàleg és natiu, accessible amb teclat i no requereix dependències.

## Música opcional

Els jocs amb música carreguen `shared/music-tracks.js` i `shared/music.js` abans de l'adaptador. El motor de música és independent de FQAudio i de la validació d'encerts. Incloure els controls `music`, `music-volume` i el crèdit `music-credit`, registrar `FQMusic.bind(clau)` i cridar `start()`, `pause()`, `resume()` i `stop()` en les transicions de la partida. No afegir enregistraments, arranjaments o MIDI de tercers sense una llicència comprovada. Consulteu [la documentació i les fonts dels MIDI](assets/music/README.md). La música no és necessària per jugar.

## Proves de regressió

Des de l'arrel del repositori, amb Node.js (sense dependències addicionals), executeu:

```sh
node tests/memphis-layout-smoke.cjs
node tests/atom-builder-smoke.cjs
node tests/atom-builder-redux-smoke.cjs
node tests/element-pop-smoke.cjs
node tests/element-pop-variants-smoke.cjs
node tests/timed-input-smoke.cjs
node tests/conductivity-connect-smoke.cjs
node tests/catalog-filter-smoke.cjs
node tests/classroom-smoke.cjs
node tests/session-smoke.cjs
node tests/music-smoke.cjs
```

La primera prova comprova el catàleg, les rutes, els controls i la sintaxi JavaScript. Les proves d’Atom Builder executen el joc amb una simulació mínima del DOM; les d’Element Pop comproven el motor de dianes emergents i les dues direccions de l’adaptador en un DOM simulat. La prova del catàleg executa els filtres de disciplina, curs i contingut amb DOM simulat. La prova de sessió comprova la sortida voluntària, el màxim local i el tancament del diàleg en un DOM simulat. La prova de música valida la correspondència dels MIDI, els bucles, el control independent, les transicions i les fallades d’àudio amb AudioContext simulat; no comprova el timbre real. No substitueixen la comprovació interactiva real al navegador. Si s'afegeixen jocs, actualitzeu el catàleg i les comprovacions en conseqüència.


## Reutilització de mecàniques

Abans de crear un joc, consulteu [MECHANICS.md](MECHANICS.md) i escolliu si convé reutilitzar una mecànica existent o introduir-ne una de nova. En noves implementacions, procureu separar la lògica del joc, les dades didàctiques, la configuració i la representació. Manteniu intactes els jocs base validats si l'adaptació és un joc independent. Afegiu al catàleg de mecàniques una entrada a l'índex i una fitxa individual per a cada joc, també quan és una variant. Incloeu obligatòriament les cinc classificacions (família, mecànica, ciència, nivell educatiu i temàtica), amb el vocabulari definit a MECHANICS.md; les tres últimes han de coincidir amb el contingut de shared/catalog.js. El nivell educatiu és el curs, no la dificultat del joc. Indiqueu també la progressió, els punts d'adaptació, el joc base si escau i les proves pendents.

## Configuració d’aula

Consulteu [CLASSROOM.md](CLASSROOM.md). Carregueu `shared/classroom.js` abans de la sessió i el so de cada joc. Conserveu els identificadors del catàleg i utilitzeu els motors d’àudio compartits (o comproveu explícitament `ArcadeClassroom.current.silent` si teniu un motor propi). El retorn al menú conserva la selecció. No modifiqueu les preferències locals quan l’enllaç bloqueja l’àudio.

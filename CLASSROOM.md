# Panell docent de Science Arcade

El [panell docent](docent.html) permet preparar un enllaç per a l'alumnat sense comptes, servidor, registre ni dades personals.

- Disciplina i curs: es poden aplicar de forma independent o combinada.
- Jocs: tots els que compleixen els filtres, o una selecció manual concreta. En mode general, si s'afegeixen jocs al catàleg que compleixen els filtres, s'inclouen automàticament. La selecció manual es manté fixa per identificadors.
- Àudio: opció per impedir activar tant els efectes com la música en la vista generada.
- L'enllaç s'actualitza automàticament i es pot copiar i previsualitzar. Si no hi ha cap joc disponible o seleccionat, no es genera cap enllaç.
- Dins de la vista d'aula, els filtres habituals només poden reduir la selecció inicial. El menú principal (inclòs el diàleg de victòria) conserva l'enllaç d'aula i el catàleg només mostra els rècords dels jocs seleccionats.

## Reutilització en altres subprojectes de Xammar Arcade

La lògica comuna és independent de l'assignatura: `shared/classroom.js`, amb un catàleg que aporta `id`, `category`, `course`, `title`, `thumbnail` i `url`. El panell llegeix aquest catàleg; no s'han de duplicar les llistes de jocs ni el currículum. A `shared/teacher.js` es poden adaptar els noms de les categories i les etiquetes; el full `shared/teacher.css` es pot adaptar a la identitat visual del subprojecte.

Format de l'enllaç (exemple):
```
index.html?aula=1&disciplina=quimica&curs=3r+ESO&silenci=1&jocs=element-pop&jocs=atom-builder
```

- `aula=1` activa la configuració.
- `disciplina` i `curs` són opcionals i coincideixen amb els valors del catàleg. Tots els filtres s'intersequen.
- `jocs` pot aparèixer diverses vegades, un identificador per valor; si no apareix, no hi ha filtre manual. Un identificador desconegut no amplia la selecció.
- `silenci=1` deshabilita controls i motors d'àudio, sense sobreescriure les preferències locals habituals.

Carregueu el mòdul abans del catàleg a la portada i abans de la sessió i els motors d'àudio a tots els jocs. A Science Arcade, `shared/home.js` utilitza `selectGames` i `link` per al catàleg; `shared/session.js` conserva la configuració al retorn; `shared/audio.js` i `shared/music.js` comproven `current.silent`. Si un altre projecte implementa un motor d'àudio propi, també ha d'impedir la reproducció quan el mode silenciós és actiu. Els controls desactivats convencionalment tenen els identificadors `sound`, `volume`, `music` i `music-volume`.

**Limitació:** és una configuració client, no un sistema d'autorització. L'alumnat pot accedir al catàleg públic directament o modificar els paràmetres de l'adreça. No impedeix l'accés directe a un joc fora de l'enllaç. No promet un bloqueig de seguretat ni fa seguiment de l'alumnat.

## Publicació i memòria cau

Quan es modifica una dependència compartida que canvia el comportament del mode aula, actualitzeu el paràmetre de versió de les referències HTML afectades. Això evita combinar una pàgina nova amb motors d’àudio o sessió desats a la memòria cau d’una versió anterior.

## Validació

Executeu `node tests/classroom-smoke.cjs` i les proves de regressió de CONTRIBUTING.md. La prova del panell utilitza DOM simulat, comprova els filtres, enllaços, navegació, controls i motors d'àudio, preferències, els 16 jocs i els rècords. Abans de publicar, cal comprovar en un navegador real: maquetació en ordinador/tauleta, teclat, còpia de l'enllaç, previsualització, cada joc i retorn al menú, i àudio real en mode silenciós i normal.

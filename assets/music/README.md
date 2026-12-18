# Música de Science Arcade

Dues seqüències MIDI noves, generades localment amb un acompanyament senzill per a l'arcade. No s'utilitza cap enregistrament ni arxiu MIDI descarregat. Les composicions originals són de domini públic; es respecta i es fa visible l'autoria. Els fitxers són arranjaments breus del tema, no reproduccions íntegres de les obres.

| Fitxer | Obra i autoria | Font musical |
| --- | --- | --- |
| `ode-to-joy.mid` | Ludwig van Beethoven (1770–1827), tema de l'Himne a l'alegria, Simfonia núm. 9, op. 125 (1824) | Tema de domini públic, transposat a do major; [material de referència del tema](https://education.nsw.gov.au/content/dam/main-education/teaching-and-learning/curriculum/key-learning-areas/creative-arts/media/documents/creative-arts-s4-music-kasca-sequences-music-handouts-piece-2-ode-to-joy.pdf). |
| `mountain-king.mid` | Edvard Grieg (1843–1907), A la sala del rei de la muntanya, Peer Gynt, suite núm. 1, op. 46, núm. 4 (1874) | [Mutopia 1888](https://www.mutopiaproject.org/cgibin/piece-info.cgi?id=1888), edició The University Society (1918), transcripció de Coyau sota CC0. |

El programa `scripts/build-midi.py` conté les notes i l'acompanyament, i genera tots dos MIDI i `shared/music-tracks.js` (els bytes dels fitxers codificats en base64, perquè també funcionin en obrir l'HTML directament, sense un servidor). Executar `python3 scripts/build-midi.py` des de l'arrel. El reproductor `shared/music.js` sintetitza les notes amb Web Audio i no necessita cap instrumentari, font sonora o servei extern. Accepta el subconjunt del format 0 amb resolució PPQ, tempo inicial constant, esdeveniments explícits de nota i canvi de programa; no és un lector de qualsevol fitxer MIDI.

La música no està sincronitzada amb les dianes i no aporta cap avantatge per puntuar; es manté la dificultat validada. Música desactivada inicialment, volum inicial del 25%, independent dels efectes. L'elecció i el volum es recorden al navegador. Si s'activa, sona únicament durant la partida (inclòs el compte enrere); la pausa, el final o la sortida n'aturen les notes. En continuar es recupera la posició del bucle. No s'engega en entrar al joc abans de prémer Comença.

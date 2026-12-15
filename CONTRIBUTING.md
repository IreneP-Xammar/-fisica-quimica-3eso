# Contribuir a Science Arcade

## Flux de treball
1. Obtenir accés al repositori amb el compte propi.
2. Treballar a develop o en una branca de funcionalitat, mai directament a main.
3. Crear games/<identificador>/ amb index.html, style.css, game.js i thumbnail.svg.
4. Afegir el joc a shared/catalog.js amb id únic, title, category, course, topic, description, thumbnail i url.
5. Provar localment obrint index.html del repositori descomprimit. Comprovar també el joc a GitHub Pages després de publicar.
6. Revisar contingut científic, llengua, puntuació, navegació, teclat i pantalla completa de joc. Obrir una pull request i fusionar només després de validació.

## Arquitectura
HTML, CSS i JavaScript estàtics, sense servidor ni dependències obligatòries. shared/styles.css conté els estils comuns; shared/home.js gestiona el catàleg; shared/scores.js els rècords locals; shared/audio.js el so. Conservar els identificadors FQ_GAMES, FQScores i FQAudio i les claus de localStorage per compatibilitat. Fer servir rutes relatives. No incorporar dades personals de l'alumnat ni credencials.

Categories: fisica, quimica, biologia, geologia. Assignar curs i contingut segons validació docent. La transferència del repositori pot canviar l'adreça de Pages: comprovar els enllaços després de transferir-lo. No pressuposeu una llicència de reutilització externa si no s'ha aprovat.

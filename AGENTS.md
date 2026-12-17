# Instruccions per a assistents de desenvolupament

Science Arcade és una plataforma educativa estàtica de ciències per a ESO. Llegiu README.md, CONTRIBUTING.md, DESIGN.md, PEDAGOGY.md i MECHANICS.md abans de modificar-la. Inspeccioneu els fitxers reals del repositori; no suposeu que el resum substitueix el codi.

Proposeu primer la mecànica, progressió, contingut i retroacció; demaneu validació docent de decisions curriculars. Desenvolupeu a develop o branca específica creada a partir de develop. Corporate Memphis és l'estil visual oficial (DESIGN.md); la branca retro és un arxiu històric, no una versió a mantenir. La branca corporate-memphis documenta la transició i no és la línia de desenvolupament habitual. Manteniu els jocs existents, les rutes relatives, els identificadors interns i les puntuacions locals. Reutilitzeu els recursos compartits. No fusionar a main sense autorització explícita. No afirmar que s'ha provat al navegador si només s'ha revisat el codi.

Catàleg inicial: Recycle Factory (mescles), Element Beat i Redux (elements), Density Lab (densitat), Atom Builder i Redux (àtoms i configuració), Formula Factory i Redux i Formula Builder (compostos binaris), Molecule Detective (molècules). Biologia: Cell Builder i Cell Builder Redux (la cèl·lula, 1r ESO), amb recursos compartits a shared/cells.js. Geologia: Mohs Lab (minerals i escala de Mohs, 1r ESO), amb proves de fregament virtual.

Documenteu decisions, limitacions i proves pendents. No introduïu secrets, dades personals, serveis externs ni dependències innecessàries. Si canvia una convenció compartida, reviseu tots els jocs afectats. El professorat valida la ciència, la llengua i la publicació.


Prioritzeu l'ampliació de la biblioteca de mecàniques reutilitzables per damunt de duplicar temàtiques. Si el professorat demana «un joc com X però sobre Y», consulteu la fitxa de MECHANICS.md i el codi real, proposeu l'adaptació i conserveu el joc base. En jocs nous, procureu separar els continguts, la configuració, la lògica i la representació; no pressuposeu un motor genèric ja implementat. Actualitzeu MECHANICS.md amb la fitxa nova o la variant i les seves limitacions.

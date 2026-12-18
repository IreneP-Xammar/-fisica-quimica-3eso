// Mateix banc de 94 elements que Element Beat, sense modificar el joc original.
window.ElementPopContent = {
  items: "H:Hidrogen|C:Carboni|N:Nitrogen|O:Oxigen|Na:Sodi|Cl:Clor|Ca:Calci|Fe:Ferro|Cu:Coure|Al:Alumini|He:Heli|Li:Liti|Mg:Magnesi|Si:Silici|P:Fòsfor|S:Sofre|K:Potassi|Zn:Zinc|Ag:Plata|Au:Or|Be:Beril·li|B:Bor|F:Fluor|Ne:Neó|Ar:Argó|Ti:Titani|Cr:Crom|Mn:Manganès|Co:Cobalt|Ni:Níquel|Br:Brom|I:Iode|Sn:Estany|Pb:Plom|Hg:Mercuri|Pt:Platí|U:Urani|Ba:Bari|Sr:Estronci|W:Wolframi|Sc:Escandi|V:Vanadi|Ga:Gal·li|Ge:Germani|As:Arsènic|Se:Seleni|Kr:Criptó|Rb:Rubidi|Y:Itri|Zr:Zirconi|Nb:Niobi|Mo:Molibdè|Tc:Tecneci|Ru:Ruteni|Rh:Rodi|Pd:Pal·ladi|Cd:Cadmi|In:Indi|Sb:Antimoni|Te:Tel·luri|Xe:Xenó|Cs:Cesi|La:Lantani|Ce:Ceri|Bi:Bismut|Pr:Praseodimi|Nd:Neodimi|Pm:Prometi|Sm:Samari|Eu:Europi|Gd:Gadolini|Tb:Terbi|Dy:Disprosi|Ho:Holmi|Er:Erbi|Tm:Tuli|Yb:Iterbi|Lu:Luteci|Hf:Hafni|Ta:Tàntal|Re:Reni|Os:Osmi|Ir:Iridi|Tl:Tal·li|Po:Poloni|At:Àstat|Rn:Radó|Fr:Franci|Ra:Radi|Ac:Actini|Th:Tori|Pa:Protactini|Np:Neptuni|Pu:Plutoni".split("|").map(pair => {
    const [value,name] = pair.split(":");
    return {value, name};
  }),
  levels: [
    {pool:10, correct:15, spawn:1100, visible:4000},
    {pool:20, correct:12, spawn:1000, visible:3400},
    {pool:40, correct:10, spawn:900, visible:2800},
    {pool:65, correct:7, spawn:800, visible:2300},
    {pool:94, correct:4, spawn:700, visible:1900}
  ],
  slots:6, bagSize:20, pointsPerHit:100, pointsPerLevel:1000,
  maxErrors:3, readyMs:1500
};

// Banc escolar: mostres sòlides i seques, 25 °C i tensió aplicada fins a 30 V.
// Classificació qualitativa; no és una garantia d'aïllament o de seguretat elèctrica.
window.ConductivityContent = {
  categories:[
    {id:"conductor",label:"Conductors"},
    {id:"insulator",label:"Aïllants"}
  ],
  items:[
    {id:"copper",name:"Coure",category:"conductor",minLevel:1},
    {id:"aluminium",name:"Alumini",category:"conductor",minLevel:1},
    {id:"iron",name:"Ferro",category:"conductor",minLevel:1},
    {id:"steel",name:"Acer",category:"conductor",minLevel:1},
    {id:"silver",name:"Plata",category:"conductor",minLevel:1},
    {id:"glass",name:"Vidre",category:"insulator",minLevel:1},
    {id:"pvc",name:"PVC",category:"insulator",minLevel:1},
    {id:"wood",name:"Fusta seca",category:"insulator",minLevel:1},
    {id:"paper",name:"Paper sec",category:"insulator",minLevel:1},
    {id:"rubber",name:"Cautxú convencional",category:"insulator",minLevel:1},
    {id:"brass",name:"Llautó",category:"conductor",minLevel:2},
    {id:"bronze",name:"Bronze",category:"conductor",minLevel:2},
    {id:"gold",name:"Or",category:"conductor",minLevel:2},
    {id:"tin",name:"Estany",category:"conductor",minLevel:2},
    {id:"zinc",name:"Zinc",category:"conductor",minLevel:2},
    {id:"porcelain",name:"Porcellana seca",category:"insulator",minLevel:2},
    {id:"polyethylene",name:"Polietilè",category:"insulator",minLevel:2},
    {id:"cork",name:"Suro sec",category:"insulator",minLevel:2},
    {id:"cardboard",name:"Cartró sec",category:"insulator",minLevel:2},
    {id:"nickel",name:"Níquel",category:"conductor",minLevel:3},
    {id:"titanium",name:"Titani",category:"conductor",minLevel:3},
    {id:"lead",name:"Plom",category:"conductor",minLevel:3},
    {id:"magnesium",name:"Magnesi",category:"conductor",minLevel:3},
    {id:"acrylic",name:"Metacrilat",category:"insulator",minLevel:3},
    {id:"nylon",name:"Niló sec",category:"insulator",minLevel:3},
    {id:"polystyrene",name:"Poliestirè",category:"insulator",minLevel:3},
    {id:"paraffin",name:"Parafina sòlida",category:"insulator",minLevel:3},
    {id:"graphite",name:"Grafit",category:"conductor",minLevel:4,reason:"El grafit condueix gràcies als electrons deslocalitzats de les seves capes."},
    {id:"tungsten",name:"Wolframi",category:"conductor",minLevel:4},
    {id:"mica",name:"Mica",category:"insulator",minLevel:4},
    {id:"ptfe",name:"PTFE (tefló)",category:"insulator",minLevel:4}
  ],
  levels:[{size:4},{size:6},{size:6},{size:8,required:["graphite"]},{size:10}],
  pointsPerHit:100, pointsPerLevel:1000, maxErrors:3
};

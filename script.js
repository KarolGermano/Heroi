// script.js
//Variaveis do herói
let Herois = [
    {nome: "Karol Targaryen", xp:10000, nivel: ""},
    {nome: "Luma Luminífera", xp:10020, nivel: ""},
    {nome: "Joas Snow", xp:9999, nivel: ""},
    {nome: "Eduardo Stark", xp:8000, nivel: ""},
    {nome: "Guilherme Stark", xp:8599, nivel: ""},
    {nome: "Rafael Stark", xp:7999, nivel: ""}
];

// Estrutura de decisão, calcular niveis baseado no xp
function classificarNivel (xp) {
if (xp <= 1000) {
return "Ferro"    
} else if(xp <= 2000) { 
    return "Bronze"   
} else if(xp <= 5000) { 
    return "Prata" 
} else if(xp <= 7000) { 
    return "Ouro" 
} else if(xp <= 8000) { 
   return "Platina" 
} else if(xp <= 9000) { 
    return "Ascendente" 
} else if(xp <= 10000) { 
    return "Imortal" 
} else { 
   return "Radiante" 
}
}

// Atribuir o nivel de cada Herói
for (let i = 0; i <Herois.length; i++) {
    Herois[i].nivel = classificarNivel (Herois[i].xp);
}

// Ordena os Herois pela xp do maior para o menor
Herois.sort ((a,b)=> b.xp - a.xp); 

// Mostra a mensagem de saida como Ranking 
console.log ("Ranking dos Heróis");
for (let i = 0; i < Herois.length; i++) {
    let Heroi = Herois [i];
    console.log (`${i + 1}° - ${Heroi.nome} tem ${Heroi.xp} XP e está no nivel: ${Heroi.nivel}`);
    
}
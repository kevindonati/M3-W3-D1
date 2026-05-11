"use strict";
// 1) Quali sono i tipi primitivi principali in TypeScript?
// string, number, boolean, null, undefined, any
// 2) Crea tre variabili tipizzate: una stringa con il tuo nome, un numero con la tua età, e un booleano che indica se stai studiando TypeScript.
let nome = "Kevin";
let eta = 24;
let studente = true;
// 3) Tipizza il parametro della seguente funzione:
const greet = (name) => {
    return "Ciao " + name;
};
// 4) Specifica il tipo di ritorno della seguente funzione:
const sum = (a, b) => {
    return a + b;
};
// 5) Crea una funzione che accetti un prezzo e restituisca il prezzo con IVA (22%). Usa i tipi appropriati.
const prezzoFinale = (costo) => {
    return console.log(costo * 1.22);
};
prezzoFinale(100);
// 6) Crea una funzione che concateni due stringhe e restituisca la lunghezza totale.
const unisci = (str1, str2) => {
    return console.log(str1.length + str2.length);
};
unisci("ciaooo", "ciao");
// 7) Cos'è un Type Union e come si scrive?
// Permette di poter asseganre diversi valori di tipi.
// ES:
let esempio;
// Esempio potrà essere sia una stringa che un booleano
// 8) Crea una variabile che possa contenere un numero, null o undefined.
let prova;
// 10) Tipizza il seguente array di numeri nei due modi possibili:
const numbers = [1, 2, 3];
// const numbers: array<number> = [1, 2, 3]
// 11) Crea una tupla per definire un array di 5 elementi, i primi 3 devono essere stringhe e gli ultimi due numeri.
const tupla = [
    "prova",
    "prova",
    "prova",
    2,
    3,
];
const classe = [
    {
        nome: "marco",
        voto: 72,
    },
    {
        nome: "luca",
        voto: 92,
    },
    {
        nome: "francesco",
        voto: 67,
    },
    {
        nome: "laura",
        voto: 74,
    },
];
// 17) Crea un oggetto che implementi l'interfaccia Auto.
const veicoli = {
    marca: "Renault",
    modello: "Clio 4 serie",
    targa: "ds845po",
    posti: 5,
};
const post1 = {
    userId: 1,
    id: 1,
    title: "sunt aut facere repellat provident occaecati excepturi optio reprehenderit",
    body: "quia et suscipit\nsuscipit recusandae consequuntur expedita et cum\nreprehenderit molestiae ut ut quas totam\nnostrum rerum est autem sunt rem eveniet architecto",
};

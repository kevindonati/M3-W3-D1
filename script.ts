// 1) Quali sono i tipi primitivi principali in TypeScript?
// string, number, boolean, null, undefined, any

// 2) Crea tre variabili tipizzate: una stringa con il tuo nome, un numero con la tua età, e un booleano che indica se stai studiando TypeScript.
let nome: string = "Kevin"
let eta: number = 24
let studente: boolean = true

// 3) Tipizza il parametro della seguente funzione:

const greet = (name: string) => {
  return "Ciao " + name
}

// 4) Specifica il tipo di ritorno della seguente funzione:

const sum = (a: number, b: number) => {
  return a + b
}

// 5) Crea una funzione che accetti un prezzo e restituisca il prezzo con IVA (22%). Usa i tipi appropriati.
const prezzoFinale = (costo: number) => {
  return console.log(costo * 1.22)
}

prezzoFinale(100)

// 6) Crea una funzione che concateni due stringhe e restituisca la lunghezza totale.
const unisci = (str1: string, str2: string) => {
  return console.log(str1.length + str2.length)
}

unisci("ciaooo", "ciao")

// 7) Cos'è un Type Union e come si scrive?
// Permette di poter asseganre diversi valori di tipi.
// ES:
let esempio: string | boolean
// Esempio potrà essere sia una stringa che un booleano

// 8) Crea una variabile che possa contenere un numero, null o undefined.
let prova: number | null | undefined

// 9) Crea un tipo per rappresentare i giorni della settimana usando union di stringhe letterali.
type giorni =
  | "lunedì"
  | "martedì"
  | "mercoledì"
  | "giovedì"
  | "venerdì"
  | "sabato"
  | "domenica"

// 10) Tipizza il seguente array di numeri nei due modi possibili:

const numbers: number[] = [1, 2, 3]
// const numbers: array<number> = [1, 2, 3]

// 11) Crea una tupla per definire un array di 5 elementi, i primi 3 devono essere stringhe e gli ultimi due numeri.
const tupla: readonly [string, string, string, number, number] = [
  "prova",
  "prova",
  "prova",
  2,
  3,
]

// 12) Qual è la differenza tra type e interface?
// type è più flessibile, mentre interface supporta extend

// 13) Definisci un'interfaccia in TypeScript per un oggetto dotato di proprietà "firstname", "lastname", e "age".
interface unionser {
  firstname: string
  lastname: string
  age: number
}

// 14) Crea un'interfaccia per un utente con email obbligatoria e telefono opzionale.
interface User2 {
  email: string
  telefono?: number
}

// 15) Crea un array tipizzato di oggetti "Studente" con nome e voto.
type studente = {
  nome: string
  voto: number
}
const classe: studente[] = [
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
]

// 16) Crea un'interfaccia base "Veicolo" e estendila per creare "Auto".
interface Veicolo {
  marca: string
  modello: string
  targa: string
}

interface Auto extends Veicolo {
  posti: number
}

// 17) Crea un oggetto che implementi l'interfaccia Auto.
const veicoli: Auto = {
  marca: "Renault",
  modello: "Clio 4 serie",
  targa: "ds845po",
  posti: 5,
}

// 18) Cosa sono i Generics in TypeScript?
// Sono come i parammetri nelle funzioni, servono per rendere le interfacce più versatili e riulitizzabili

// 19) È possibile avere più tipi generici in un'interfaccia?
// si, separate da virgole

// 20) Crea un'interfaccia generica per una risposta API.

interface post<U, I, T, B> {
  userId: U
  id: I
  title: T
  body: B
}

const post1: post<number, number, string, string> = {
  userId: 1,
  id: 1,
  title:
    "sunt aut facere repellat provident occaecati excepturi optio reprehenderit",
  body: "quia et suscipit\nsuscipit recusandae consequuntur expedita et cum\nreprehenderit molestiae ut ut quas totam\nnostrum rerum est autem sunt rem eveniet architecto",
}

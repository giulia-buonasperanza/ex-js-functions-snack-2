/*Crea una funzione dichiarativa chiamata somma che accetta due numeri e restituisce la loro somma.*/

function somma(a, b){
    return a + b;
}
console.log(somma(9,5));

/*Definisci la stessa funzione somma ma come funzione anonima assegnata a una variabile*/

const somma2 = function(a,b) {
    return a + b;
}

console.log(somma2(4,5));

/*Riscrivi la funzione somma con la sintassi delle arrow functions.*/

const somma3 = (a, b) => a + b;

console.log(somma3(3,6));
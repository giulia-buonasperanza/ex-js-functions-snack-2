/*Scrivi una funzione creaTimer che accetta un tempo (in ms) 
e restituisce una nuova funzione che avvia un setTimeout per stampare "Tempo scaduto!".*/


function creaTimer(tempo) {

    return function() {

        setTimeout( () => {
            console.log("Tempo scaduto!");
         }, tempo);
    };
}

const timer = creaTimer(3000); // Crea un timer di 3 secondi
timer(); // Avvia il timer, dopo 3 secondi stamperà "Tempo scaduto!"
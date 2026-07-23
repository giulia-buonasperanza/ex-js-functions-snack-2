/*Definisci una funzione creaContatoreAutomatico che accetta un intervallo di tempo e restituisce una funzione che avvia un setInterval, 
incrementando un contatore e stampandolo.*/

function creaContatoreAutomatico(tempo) {

    let contatore = 0;

    return function () {
        setInterval(() => {
            contatore++;
            console.log(contatore);
        }, tempo

        );
    }
}

const conta = creaContatoreAutomatico(1000);
conta();
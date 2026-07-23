/*Scrivi una funzione eseguiEferma che accetta un messaggio, 
un tempo di avvio e un tempo di stop. Il messaggio deve essere stampato a intervalli regolari, 
ma si deve fermare dopo il tempo di stop.*/

function eseguiEferma(messaggio, avvio, stop) {

    const id = setInterval(() => {
        console.log(messaggio);
    }, avvio
    );

    setTimeout(() => {
        clearInterval(id);
    }, stop

    );

}

eseguiEferma("Ciao!", 1000, 5000); // Stampa "Ciao!" ogni secondo per 5 secondi
/*Definisci una funzione eseguiOperazione che accetta tre parametri: due numeri e una funzione operatore (callback).
 La funzione deve eseguire l'operazione fornita sui due numeri.*/


 const somma = (a,b) => a + b;
 const moltiplicazione = (a, b) => a * b;  
 
 function eseguiOperazione (a, b, operazione) {

    return operazione (a, b);

 }

 console.log(eseguiOperazione(3, 4, somma));
 console.log(eseguiOperazione (3, 4, moltiplicazione));
//prezzo biglietto €/km = 0.21
//Chiedere km da percorrere e età passegero,

const prezzoKm = 0.21


//Recupero dati utente

const inputKm = prompt("Quanti Km vuoi Percorrere oggi?");
const inputEtaPasseggero = prompt("Età Passeggero?");
let costoBiglietto = null;

console.log("km", inputKm, "eta", inputEtaPasseggero);

//Converto i dati input in numeri interi

const Km = parseInt(inputKm);
const etaPasseggero = parseInt(inputEtaPasseggero);



// Elaboro dati con i vari sconti

if (etaPasseggero < 18) {
    costoBiglietto = ((Km * prezzoKm) * (100 - 20) / 100);
    

} else if (etaPasseggero > 65) {
    costoBiglietto = ((Km * prezzoKm) * (100 - 40) / 100);

} else {
    costoBiglietto = Km * prezzoKm;
}



//Risultato in console



console.log("Costo Biglietto", costoBiglietto.toFixed(2));


// Faccio comparire il risultato in pagina

document.getElementById("km").innerHTML = Km;
document.getElementById("eta").innerHTML = etaPasseggero;
document.getElementById("prezzoFinale").innerHTML = costoBiglietto.toFixed(2);
// Tableau des notes
let notes = [12, 8, 15, 10, 7];

// 1. Calcul de la moyenne
let somme = 0;
for (let i = 0; i < notes.length; i++) {
    somme += notes[i];
}
let moyenne = somme / notes.length;

// 2. Meilleure note
let meilleureNote = notes[0];

for (let i = 1; i < notes.length; i++) {
    if (notes[i] > meilleureNote) {
        meilleureNote = notes[i];
    }
}

console.log("Meilleure note :", meilleureNote);


// 3. Nombre de notes ≥ 10
let nobmreSup10 = 0;
for (let i = 0; i < notes.length; i++) {
    if (notes[i] >= 10) {
        nobmreSup10++;
    }
}

// Affichage du résumé
console.log("Résumé des notes :");
console.log("Moyenne :", moyenne);
console.log("Meilleure note :", meilleureNote);
console.log("Nombre de notes ≥ 10 :", nobmreSup10);

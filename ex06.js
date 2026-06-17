function niveauPile(pourcentage) {
    let per = pourcentage;

    if (per >= 80) {
        return "Plein"
    }

    if (per >= 30) {
        return "Correct"
    }

    if (per >= 10) {
        return "Faible"
    }

    if (per < 10) {
        return "Critique"
    }
}

console.log(niveauPile(5)); // Résultat attendu : "Critique"
console.log(niveauPile(20)); // Résultat attendu : "Faible"
console.log(niveauPile(50)); // Résultat attendu : "Correct"
console.log(niveauPile(95)); // Résultat attendu : "Plein"  
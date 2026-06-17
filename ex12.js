function calculerScoreTotal(tabJoueurs) {
	let result = 0;
	for (let i = 0; i < tabJoueurs.length; i++) {
		result += tabJoueurs[i].score;
	}
	return result;
}

console.log(
	calculerScoreTotal([
		{ pseudo: "Alpha", score: 120 },
		{ pseudo: "Bravo", score: 80 },
		{ pseudo: "Charlie", score: 200 },
	]),
);
// Résultat attendu : 400

console.log(
	calculerScoreTotal([
		{ pseudo: "Souris", score: 25 },
		{ pseudo: "Clavier", score: 75 },
	]),
);
// Résultat attendu : 100

console.log(calculerScoreTotal([]));
// Résultat attendu : 0

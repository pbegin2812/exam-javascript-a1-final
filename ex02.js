function convertirEnCentimetres(metres, centimetres) {
	return metres * 100 + centimetres;
}

console.log(convertirEnCentimetres(1, 30)); // Résultat attendu : 130
console.log(convertirEnCentimetres(0, 45)); // Résultat attendu : 45
console.log(convertirEnCentimetres(2, 0)); // Résultat attendu : 200

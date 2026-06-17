function apprecierTemperature(temperature) {
	let temp = temperature;

	if (temp >= 30) {
		return "Caniculaire";
	}

	if (temp >= 20) {
		return "Chaud";
	}

	if (temp >= 10) {
		return "Doux";
	}

	if (temp >= 0) {
		return "Frais";
	}

	if (temp < 0) {
		return "Glacial";
	}
}

console.log(apprecierTemperature(30)); // Résultat attendu : "Caniculaire"
console.log(apprecierTemperature(25)); // Résultat attendu : "Chaud"
console.log(apprecierTemperature(15)); // Résultat attendu : "Doux"
console.log(apprecierTemperature(0)); // Résultat attendu : "Frais"
console.log(apprecierTemperature(-7)); // Résultat attendu : "Glacial"

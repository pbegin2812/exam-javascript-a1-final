function plusPetit(a, b) {
	let num1 = a;
	let num2 = b;

	if (num1 > num2) {
		return num2;
	} else {
        return num1;
    }
}

console.log(plusPetit(10, 3)); // Résultat attendu : 3
console.log(plusPetit(7, 42)); // Résultat attendu : 7
console.log(plusPetit(5, 5)); // Résultat attendu : 5

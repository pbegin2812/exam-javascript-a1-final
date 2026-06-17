function compterPositifs(tab) {
	let count = 0;
	for (const n of tab) {
		if (n > 0) {
            count += 1;
		}
	}
    return count;
}

console.log(compterPositifs([1, -2, -5, 0, 3])); // Résultat attendu : 2
console.log(compterPositifs([4, 8, 15, 16])); // Résultat attendu : 4
console.log(compterPositifs([-1, -2, -3])); // Résultat attendu : 0

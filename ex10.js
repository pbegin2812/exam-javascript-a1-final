function elementsCommuns(tab1, tab2) {
	let result = [];
	while (tab1.length > 0 && tab2.length > 0) {
		if (tab1[0] < tab2[0]) {
			tab1.shift();
		} else if (tab1[0] > tab2[0]) {
			tab2.shift();
		} else {
			result.push(tab1.shift());
			tab2.shift();
		}
	}

	return result;
}

console.log(elementsCommuns([1, 2, 3], [2, 3, 4])); // Résultat attendu : [2, 3]
console.log(elementsCommuns([1, 2, 3, 4], [5, 6])); // Résultat attendu : []
console.log(elementsCommuns(["a", "b", "c"], ["c", "a"])); // Résultat attendu : ["a", "c"]

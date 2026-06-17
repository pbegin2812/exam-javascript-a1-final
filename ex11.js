function trouverMoinsCher(tabProduits) {
	if (tabProduits.length === 0) return null;
	let moinsCher = tabProduits[0];
	for (let i = 1; i < tabProduits.length; i++) {
		if (tabProduits[i].prix < moinsCher.prix) {
			moinsCher = tabProduits[i];
		}
	}
	return moinsCher;
}

console.log(
	trouverMoinsCher([
		{ nom: "Télévision", prix: 499 },
		{ nom: "Casque audio", prix: 89 },
		{ nom: "Smartphone", prix: 649 },
	]),
);
// Résultat attendu : { nom: "Casque audio", prix: 89 }

console.log(
	trouverMoinsCher([
		{ nom: "Souris", prix: 25 },
		{ nom: "Clavier", prix: 75 },
	]),
);
// Résultat attendu : { nom: "Souris", prix: 25 }

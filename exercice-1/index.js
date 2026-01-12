// Sélection de la liste <ul>
let liste = document.querySelector("ul");

// Création du nouvel élément <li>
let nouvelIngredient = document.createElement("li");
nouvelIngredient.textContent = "Beurre";

// Ajout à la fin de la liste
liste.appendChild(nouvelIngredient);

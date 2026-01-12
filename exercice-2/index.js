// Sélection de la liste <ol>
let listePreparation = document.querySelector("ol");

// Création du nouvel élément <li>
let nouvelleEtape = document.createElement("li");
nouvelleEtape.textContent = "Préchauffer le four";

// Insertion au début de la liste <ol>
listePreparation.insertBefore(nouvelleEtape, listePreparation.firstChild);


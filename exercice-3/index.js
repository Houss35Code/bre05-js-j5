// Sélection du body
let body = document.querySelector("body");

// Création de l'élément <a>
let lien = document.createElement("a");

// Ajout du texte du lien
lien.textContent = "L'article de Wikipédia sur le Lorem Ipsum";

// Ajout de l'attribut href
lien.setAttribute("href", "https://fr.wikipedia.org/wiki/Lorem_ipsum");

// Ajout du lien à la fin du body
body.appendChild(lien);

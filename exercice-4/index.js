window.addEventListener("DOMContentLoaded", () => {

    let todos = [
        "Rappeler l'école",
        "Faire les courses",
        "Récupérer le colis à la Poste",
        "Faire la litière du chat",
        "Ranger le bureau"
    ];

    // Création de la liste <ul>
    let liste = document.createElement("ul");

    // Parcours du tableau todos
    for (let i = 0; i < todos.length; i++) {

        // Création d'un <li>
        let item = document.createElement("li");
        item.textContent = todos[i];

        // Clic sur un <li> → texte barré
        item.addEventListener("click", function () {
            item.style.textDecoration = "line-through";
        });

        // Ajout du <li> à la <ul>
        liste.appendChild(item);
    }

    // Ajout de la <ul> au body
    document.body.appendChild(liste);
});



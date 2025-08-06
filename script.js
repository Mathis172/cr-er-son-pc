
let composants = {};

fetch("composants.json")
    .then(res => res.json())
    .then(data => composants = data);

function genererConfig() {
    const budget = parseInt(document.getElementById("budget").value);
    const site = document.getElementById("site").value;
    const composantsSite = composants[site];
    const liste = document.getElementById("config-list");
    liste.innerHTML = "";

    let total = 0;
    for (let compo of composantsSite) {
        if (total + compo.prix <= budget) {
            const li = document.createElement("li");
            li.textContent = `${compo.type} : ${compo.nom} - ${compo.prix}€`;
            liste.appendChild(li);
            total += compo.prix;
        }
    }

    const totalLi = document.createElement("li");
    totalLi.innerHTML = `<strong>Total : ${total}€</strong>`;
    liste.appendChild(totalLi);
}

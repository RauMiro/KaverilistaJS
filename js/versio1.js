
const KAVEREITA = 10;

document.getElementById("aloita").addEventListener("click", function () {
    const kaverit = []; 

    for (let i = 0; i < KAVEREITA; i++) {
        let nimi = prompt("Anna kaverin nimi:");

        if (nimi === null) {
            break;
        }

        nimi = nimi.trim();
        if (nimi === "") {
            i--; 
            continue;
        }

        kaverit.push(nimi);
    }

    tulostaLista(kaverit);
});

function tulostaLista(kaverit) {
    const lista = document.getElementById("lista");
    lista.innerHTML = "";

    kaverit.forEach(function (nimi) {
        const li = document.createElement("li");
        li.textContent = nimi;
        lista.appendChild(li);
    });
}

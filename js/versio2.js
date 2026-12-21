const kaverit = []; 

const kentta = document.getElementById("nimi");
const lista = document.getElementById("lista");

function lisaa() {
    const nimi = kentta.value.trim();
    if (nimi === "") {
        alert("Kirjoita ensin nimi.");
        return;
    }
    kaverit.push(nimi);
    tyhjennaKentta();
    paivitaLista();
}

function poista() {
    const nimi = kentta.value.trim();
    if (nimi === "") {
        alert("Kirjoita poistettavan kaverin nimi.");
        return;
    }
    const indeksi = kaverit.findIndex(function (k) {
        return k.toLowerCase() === nimi.toLowerCase();
    });
    if (indeksi === -1) {
        alert("Nimeä \"" + nimi + "\" ei löytynyt listasta.");
        return;
    }
    kaverit.splice(indeksi, 1);
    tyhjennaKentta();
    paivitaLista();
}

function jarjesta() {
    kaverit.sort(function (a, b) {
        return a.localeCompare(b, "fi");
    });
    paivitaLista();
}

function paivitaLista() {
    lista.innerHTML = "";
    kaverit.forEach(function (nimi) {
        const li = document.createElement("li");
        li.textContent = nimi;
        lista.appendChild(li);
    });
}

function tyhjennaKentta() {
    kentta.value = "";
    kentta.focus();
}

document.getElementById("lisaa").addEventListener("click", lisaa);
document.getElementById("poista").addEventListener("click", poista);
document.getElementById("jarjesta").addEventListener("click", jarjesta);

kentta.addEventListener("keydown", function (e) {
    if (e.key === "Enter") {
        lisaa();
    }
});

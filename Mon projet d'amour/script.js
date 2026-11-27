function accepter() {
    document.getElementById("question").style.display = "none";

    document.getElementById("lettre").style.display = "block";
}

function refuser() {
    let bouton = document.getElementById("non");

    document.getElementById("message").innerHTML =
        "Oups ! 😂 Le destin veut que tu réessayes ! ❤️";

    let x = Math.random() * 160 - 80;
    let y = Math.random() * 100 - 50;

    bouton.style.transform =
        "translate(" + x + "px," + y + "px)";
}

// Animation des cœurs
function creerCoeur() {
    let coeur = document.createElement("div");

    coeur.className = "coeur";
    coeur.innerHTML = "❤️";

    coeur.style.left = Math.random() * 100 + "vw";

    coeur.style.animationDuration =
        (Math.random() * 3 + 3) + "s";

    document.body.appendChild(coeur);

    setTimeout(() => {
        coeur.remove();
    }, 6000);
}

setInterval(creerCoeur, 500);
/* Charge les templates */

async function loadTemplate(id, file) {
    const response = await fetch(file);
    const html = await response.text();
    document.getElementById(id).innerHTML = html;
}

loadTemplate("header", "templates/header.html");
loadTemplate("footer", "templates/footer.html");

/* Barre de progression */
const progressBar = document.getElementById("scroll-progress");

function updateScrollProgress() {
    if (!progressBar) {
        return;
    }

    // Position actuelle du scroll
    const scrollTop = window.scrollY;

    // Distance totale du scroll possible
    const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;

    //Calcul du pourcentage du scroll
    const scrollPercentage = (scrollTop / scrollHeight) * 100;

    // Mise à jour du scroll
    progressBar.style.width = scrollPercentage + "%";
    progressBar.setAttribute("aria-valuenow", Math.round(scrollPercentage));
}

window.addEventListener("scroll", updateScrollProgress);
updateScrollProgress();
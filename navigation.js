"use strict";

/* ==========================================================================
   Navigation de la page unique – navigation.js
   Met en évidence, dans le menu, la section actuellement à l'écran.
   ========================================================================== */

const menu = document.querySelector("main > .section");

const elements = Array.from(menu.querySelectorAll('a[href^="#"]'))
    .map((lien) => ({ lien, section: document.querySelector(lien.getAttribute("href")) }))
    .filter((element) => element.section);

let animationEnCours = false;

function mettreAJourMenu() {
    animationEnCours = false;

    // Une section devient active quand son haut passe sous le menu
    const seuil = menu.offsetHeight + 80;
    let actif = elements[0];

    for (const element of elements) {
        if (element.section.getBoundingClientRect().top <= seuil) {
            actif = element;
        }
    }

    // En bas de page, la dernière section (courte) doit pouvoir être active
    const finDePage =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
    if (finDePage) {
        actif = elements[elements.length - 1];
    }

    for (const element of elements) {
        if (element === actif) {
            element.lien.setAttribute("aria-current", "location");
        } else {
            element.lien.removeAttribute("aria-current");
        }
    }
}

function planifierMiseAJour() {
    if (!animationEnCours) {
        animationEnCours = true;
        requestAnimationFrame(mettreAJourMenu);
    }
}

window.addEventListener("scroll", planifierMiseAJour, { passive: true });
window.addEventListener("resize", planifierMiseAJour);
mettreAJourMenu();

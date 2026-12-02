"use strict";

/* ==========================================================================
   Animations d'entrée au défilement – animations.js
   Chaque bloc apparaît quand il entre à l'écran, avec un léger décalage
   entre les éléments d'un même groupe (titre, puis texte, puis pastilles…).
   Sans animation si l'utilisateur a demandé de réduire les mouvements.
   ========================================================================== */

const CIBLES = [
    "main > section > h2",
    "main > section > p",
    ".skills li",
    ".project-card",
    ".project-controls",
    "#contact-form .form-field",
    "#contact-form > button"
];

const DECALAGE_MS = 80;  // délai entre deux éléments d'un même groupe
const DECALAGE_MAX = 5;  // au-delà, tous les éléments suivants partent ensemble

const reduireMouvements = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (!reduireMouvements && "IntersectionObserver" in window) {
    const elements = Array.from(document.querySelectorAll(CIBLES.join(",")));
    const compteurs = new Map();

    // Prépare chaque élément : état caché + délai selon sa place dans son groupe
    for (const element of elements) {
        const rang = compteurs.get(element.parentElement) || 0;
        compteurs.set(element.parentElement, rang + 1);

        element.style.setProperty("--delay", `${Math.min(rang, DECALAGE_MAX) * DECALAGE_MS}ms`);
        element.classList.add("reveal");
    }

    const observateur = new IntersectionObserver(
        (entrees) => {
            for (const entree of entrees) {
                if (entree.isIntersecting) {
                    entree.target.classList.add("is-visible");
                    observateur.unobserve(entree.target);
                }
            }
        },
        { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }
    );

    elements.forEach((element) => observateur.observe(element));

    // Quand on change de projet, la carte rejoue une courte entrée
    const carte = document.querySelector(".project-card");
    for (const id of ["previous-project", "next-project"]) {
        const bouton = document.getElementById(id);
        if (bouton && carte) {
            bouton.addEventListener("click", () => {
                carte.style.setProperty("--delay", "0ms");
                carte.classList.remove("is-visible");
                void carte.offsetWidth; // force le navigateur à relancer l'animation
                carte.classList.add("is-visible");
            });
        }
    }
}

"use strict";

/* ==========================================================================
   Mode clair / sombre – theme.js
   - Respecte le choix enregistré, sinon la préférence du système.
   - Suit le système en direct tant que l'utilisateur n'a rien choisi.
   (Le thème initial est posé par le petit script dans le <head> de chaque
   page, pour éviter un flash de la mauvaise couleur au chargement.)
   ========================================================================== */

const CLE_THEME = "theme";
const racine = document.documentElement;
const bouton = document.getElementById("theme-toggle");
const preferenceSysteme = window.matchMedia("(prefers-color-scheme: dark)");

function lireChoix() {
    try {
        const valeur = localStorage.getItem(CLE_THEME);
        return valeur === "light" || valeur === "dark" ? valeur : null;
    } catch (_) {
        return null; // stockage indisponible (navigation privée, etc.)
    }
}

function enregistrerChoix(theme) {
    try {
        localStorage.setItem(CLE_THEME, theme);
    } catch (_) {
        /* le thème reste appliqué pour la visite en cours */
    }
}

function appliquerTheme(theme) {
    racine.dataset.theme = theme;

    if (bouton) {
        const cible = theme === "dark" ? "clair" : "sombre";
        bouton.setAttribute("aria-label", `Passer en mode ${cible}`);
        bouton.title = `Passer en mode ${cible}`;
    }
}

function themeInitial() {
    return lireChoix() || (preferenceSysteme.matches ? "dark" : "light");
}

appliquerTheme(themeInitial());

if (bouton) {
    bouton.hidden = false;

    bouton.addEventListener("click", () => {
        const nouveau = racine.dataset.theme === "dark" ? "light" : "dark";
        appliquerTheme(nouveau);
        enregistrerChoix(nouveau);
    });
}

// Tant qu'aucun choix n'est enregistré, on suit le réglage du système
preferenceSysteme.addEventListener("change", (evenement) => {
    if (!lireChoix()) {
        appliquerTheme(evenement.matches ? "dark" : "light");
    }
});
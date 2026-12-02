"use strict";

/* ==========================================================================
   Formulaire de contact – contactsys.js
   Envoi direct via Formspree (aucun serveur à gérer).
   ========================================================================== */

// ⚠️ Remplace par l'URL de ton formulaire Formspree
// (visible sur formspree.io, de la forme https://formspree.io/f/xxxxxxxx)
const FORMSPREE_URL = "https://formspree.io/f/xppdvjdk";

const formulaire = document.getElementById("contact-form");
const statut = document.getElementById("contact-status");
const boutonEnvoi = formulaire.querySelector('button[type="submit"]');
const texteBouton = boutonEnvoi.textContent;

function afficherStatut(message, type) {
    statut.textContent = message;
    statut.className = type || "";
}

function basculerChargement(enCours) {
    boutonEnvoi.disabled = enCours;
    boutonEnvoi.textContent = enCours ? "Envoi en cours…" : texteBouton;
    formulaire.setAttribute("aria-busy", String(enCours));
}

formulaire.addEventListener("submit", async (evenement) => {
    evenement.preventDefault();

    // Validation native (champs requis, format de l'e-mail)
    if (!formulaire.checkValidity()) {
        formulaire.reportValidity();
        afficherStatut("Vérifie les champs en erreur avant d’envoyer.", "error");
        return;
    }

    const donnees = new FormData(formulaire);

    // Les espaces seuls passent la validation "required" : on les refuse ici
    const champs = ["name", "email", "subject", "message"];
    if (champs.some((champ) => !String(donnees.get(champ)).trim())) {
        afficherStatut("Tous les champs sont obligatoires.", "error");
        return;
    }

    // Anti-spam : si un champ piège "_gotcha" existe dans le HTML et qu'il est
    // rempli, c'est un robot. On simule un succès sans rien envoyer.
    if (donnees.get("_gotcha")) {
        afficherStatut("Message envoyé. Merci, je vous réponds vite !", "success");
        formulaire.reset();
        return;
    }

    // Formspree utilise "_subject" comme objet de l'e-mail reçu
    // et le champ "email" comme adresse de réponse.
    donnees.set("_subject", `Portfolio : ${String(donnees.get("subject")).trim()}`);

    basculerChargement(true);
    afficherStatut("Envoi en cours…");

    try {
        const reponse = await fetch(FORMSPREE_URL, {
            method: "POST",
            body: donnees,
            headers: { Accept: "application/json" },
        });

        if (reponse.ok) {
            afficherStatut("Message envoyé. Merci, je te réponds vite !", "success");
            formulaire.reset();
            return;
        }

        // Formspree renvoie parfois le détail des erreurs de validation
        let detail = "";
        try {
            const json = await reponse.json();
            if (Array.isArray(json.errors)) {
                detail = json.errors.map((e) => e.message).join(" ");
            }
        } catch (_) {
            /* réponse non JSON : on ignore */
        }

        afficherStatut(
            detail || "L’envoi a échoué. Réessaie dans un instant.",
            "error"
        );
    } catch (_) {
        // Pas de connexion, ou requête bloquée
        afficherStatut(
            "Impossible de joindre le serveur. Vérifie ta connexion et réessaie.",
            "error"
        );
    } finally {
        basculerChargement(false);
    }
});

// Efface le message d'erreur dès que l'utilisateur corrige un champ
formulaire.addEventListener("input", () => {
    if (statut.classList.contains("error")) {
        afficherStatut("");
    }
});
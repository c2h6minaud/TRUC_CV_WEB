"use strict";

// Pour ajouter un projet, ajoutez un objet avec title, description et image
// (le chemin de l'image est facultatif, par exemple "img/mon-projet.png").
const projects = [
    {
        title: "Aux confins d'Athanor",
        description: "Ce projet était un projet scolaire réalisé en groupe. Nous avons dû créer de A à Z un RPG en Golang dans le terminal, en gérant des déplacements entre chaque zone, des magasins, une forge, une bibliothèque ainsi que 3 monstres par zone à combattre, et un boss final pour le jeu. Nous avons donc dû gérer un inventaire mais aussi les stats de notre joueur qui pouvaient augmenter avec un système de niveaux, d'armes et d'armures. Le combat peut se dérouler comme le joueur l'entend : il dispose de trois attaques qui utilisent plus ou moins d'endurance selon les dégâts faits au monstre adverse. Le joueur peut également créer le personnage de son choix en lui donnant un nom, une classe parmi 4 et une race parmi 3.",
        image: ""
    },
    {
        title: "Portfolio",
        description: "Ce projet est une mise en pratique de l'utilisation intelligente de l'IA. Par exemple, j'ai fait tout le code HTML au début, et l'IA était là pour faire le CSS et le JavaScript que je ne connais pas. J'ai donc pu apprendre à utiliser l'IA pour m'aider dans mes projets et créer ce portfolio.",
        image: ""
    }
];


const titleElement = document.getElementById("project-title");
const descriptionElement = document.getElementById("project-description");
const imageElement = document.getElementById("project-image");
const countElement = document.getElementById("project-count");
const previousButton = document.getElementById("previous-project");
const nextButton = document.getElementById("next-project");

let currentProject = 0;

function showProject(index) {
    const project = projects[index];

    titleElement.textContent = project.title;
    descriptionElement.textContent = project.description;
    imageElement.hidden = !project.image;
    imageElement.removeAttribute("src");

    if (project.image) {
        imageElement.src = project.image;
        imageElement.alt = `Image du projet ${project.title}`;
    } else {
        imageElement.alt = "";
    }

    countElement.textContent = `${index + 1} / ${projects.length}`;
    previousButton.disabled = projects.length < 2;
    nextButton.disabled = projects.length < 2;
}

previousButton.addEventListener("click", () => {
    currentProject = (currentProject - 1 + projects.length) % projects.length;
    showProject(currentProject);
});

nextButton.addEventListener("click", () => {
    currentProject = (currentProject + 1) % projects.length;
    showProject(currentProject);
});

showProject(currentProject);


import "./styles/main.css";

import { initializeSnow } from "./services/snow.js";
import { createQuizController } from "./services/quizController.js";
import { createElfCharacter } from "./components/ElfCharacter.js";

import { questions } from "./data/questions.js";
import { elfMessages } from "./data/elfMessages.js";

// HTML-Elemente
const app = document.querySelector("#app");
const startButton = document.querySelector("#start-button");
const welcomeSection = document.querySelector(".welcome");
const description = document.querySelector(".welcome__description");

// Quiz initialisieren
const quiz = createQuizController(app, questions);

// Wichtel auf der Startseite anzeigen
if (welcomeSection && description) {
    const elf = createElfCharacter(elfMessages.welcome);

    welcomeSection.insertBefore(elf.element, description);
}

// Quiz starten
startButton.addEventListener("click", () => {
    quiz.start();
});

// Schneefall starten
initializeSnow().catch((error) => {
    console.error("Schneefall konnte nicht geladen werden:", error);
});

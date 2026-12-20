
import { createElfCharacter } from "./ElfCharacter.js";
import { elfMessages } from "../data/elfMessages.js";

/**
 * Erstellt die Abschlussseite des Weihnachtsquiz.
 *
 * @returns {HTMLElement}
 */
export function createFinalScreen() {
    const section = document.createElement("section");
    section.className = "quiz-screen final-screen";

    const eyebrow = document.createElement("p");
    eyebrow.className = "quiz-progress";
    eyebrow.textContent = "✦ MISSION ERFOLGREICH ✦";

    const title = document.createElement("h1");
    title.textContent = "🎄 Geschafft, Petra! 🎄";

    const elf = createElfCharacter(
        "Juhuuu, Petra! Du hosch es tatsächlich gschafft!"
    );

    const description = document.createElement("p");
    description.textContent =
        "Alle zehn Herausforderungen gemeistert!";

    const surprise = document.createElement("p");
    surprise.className = "final-message";
    surprise.textContent = elfMessages.finale;

    const greeting = document.createElement("p");
    greeting.textContent = "🎅 Ho ho ho! Frohe Weihnachten!";

    section.append(
        eyebrow,
        title,
        elf.element,
        description,
        surprise,
        greeting
    );

    return section;
}

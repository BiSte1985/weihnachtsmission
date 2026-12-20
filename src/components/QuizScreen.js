
import { isCorrectAnswer } from "../services/answerValidator.js";
import { createElfCharacter } from "./ElfCharacter.js";
import { elfMessages } from "../data/elfMessages.js";

/**
 * Startet eine kurze Konfetti-Animation.
 * Keine zusätzliche Bibliothek erforderlich.
 */
function celebrateCorrectAnswer(section) {
    const confetti = document.createElement("div");
    confetti.className = "quiz-confetti";
    confetti.setAttribute("aria-hidden", "true");

    const colors = [
        "#f6d991", // Gold
        "#d4ad60", // Dunkelgold
        "#e74c3c", // Rot
        "#ffffff", // Weiß
        "#67bc82"  // Grün
    ];

    const particleCount = 32;

    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement("span");
        particle.className = "quiz-confetti__piece";

        // Gleichmäßig in alle Richtungen verteilen
        const angle = (i / particleCount) * Math.PI * 2;
        const distance = 110 + Math.random() * 170;

        const x = Math.cos(angle) * distance;
        const y = Math.sin(angle) * distance;

        particle.style.setProperty("--x", `${x}px`);
        particle.style.setProperty("--y", `${y}px`);
        particle.style.setProperty(
            "--rotation",
            `${Math.random() * 720 - 360}deg`
        );

        particle.style.backgroundColor =
            colors[i % colors.length];

        particle.style.animationDelay =
            `${Math.random() * 120}ms`;

        confetti.append(particle);
    }

    section.append(confetti);

    // Aufräumen, nachdem die Animation beendet ist
    window.setTimeout(() => {
        confetti.remove();
    }, 1400);
}

/**
 * Erstellt einen einzelnen Quizbildschirm.
 */
export function createQuizScreen(
    question,
    index,
    total,
    onCorrectAnswer
) {
    const section = document.createElement("section");
    section.className = "quiz-screen";

    const initialMessage =
        index === total - 1
            ? elfMessages.lastQuestion
            : elfMessages.question;

    const elf = createElfCharacter(initialMessage);

    const progress = document.createElement("p");
    progress.className = "quiz-progress";
    progress.textContent = `Frage ${index + 1} von ${total}`;

    const title = document.createElement("h1");
    title.textContent = `Die ${index + 1}. Herausforderung`;

    const questionText = document.createElement("p");
    questionText.className = "quiz-question";
    questionText.textContent = question.question;

    const form = document.createElement("form");
    form.className = "quiz-form";

    const label = document.createElement("label");
    label.htmlFor = "answer-input";
    label.textContent = "Deine Antwort:";

    const input = document.createElement("input");
    input.id = "answer-input";
    input.name = "answer";
    input.type = "text";
    input.required = true;
    input.autocomplete = "off";
    input.placeholder = "Antwort eingeben ...";

    const button = document.createElement("button");
    button.type = "submit";
    button.textContent = "Antwort überprüfen ✓";

    const feedback = document.createElement("p");
    feedback.id = "answer-feedback";
    feedback.setAttribute("role", "status");
    feedback.setAttribute("aria-live", "polite");

    form.addEventListener("submit", (event) => {
        event.preventDefault();

        // Mehrfaches Abschicken verhindern
        if (button.disabled) {
            return;
        }

        const expectedAnswers =
            question.answers ?? question.answer;

        const maxTypos = question.maxTypos ?? 0;

        const correct = isCorrectAnswer(
            input.value,
            expectedAnswers,
            { maxTypos }
        );

        // Vorherige Fehleranimation zurücksetzen
        section.classList.remove("quiz-shake");
        input.classList.remove("quiz-input-error");

        if (correct) {
            // RICHTIGE ANTWORT

            elf.setMessage(elfMessages.correct);

            feedback.textContent =
                "🎉 BRAVO, PETRA! Des war goldrichtig!";

            feedback.className = "feedback-success";

            input.disabled = true;
            button.disabled = true;

            section.classList.add("quiz-correct");

            // Konfetti auslösen
            if (!window.matchMedia?.(
                "(prefers-reduced-motion: reduce)"
            ).matches) {
                celebrateCorrectAnswer(section);
            }

            // Automatische Navigation nach 1,5 Sekunden
            window.setTimeout(() => {
                onCorrectAnswer();
            }, 1500);

        } else {
            // FALSCHE ANTWORT

            elf.setMessage(elfMessages.incorrect);

            feedback.textContent =
                "🧝 Ojeee, Petra! Des war wohl nix. " +
                "Probier's no amol!";

            feedback.className = "feedback-error";

            // Animation bei jeder falschen Antwort neu starten
            void section.offsetWidth;

            section.classList.add("quiz-shake");
            input.classList.add("quiz-input-error");

            input.focus();
            input.select();
        }
    });

    // Fehleranimation nach ihrem Ende zurücksetzen
    section.addEventListener("animationend", (event) => {
        if (event.animationName === "quiz-shake-animation") {
            section.classList.remove("quiz-shake");
            input.classList.remove("quiz-input-error");
        }
    });

    form.append(label, input, button);

    section.append(
        progress,
        title,
        elf.element,
        questionText,
        form,
        feedback
    );

    return section;
}

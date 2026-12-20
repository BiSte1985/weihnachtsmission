
import { isCorrectAnswer } from "../services/answerValidator.js";
import { createElfCharacter } from "./ElfCharacter.js";
import { elfMessages } from "../data/elfMessages.js";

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

        // Eine bereits richtige Antwort nicht erneut verarbeiten
        if (button.disabled) {
            return;
        }

        const userAnswer = input.value;

        // Frage 10 besitzt mehrere gültige Antworten.
        const expectedAnswers =
            question.answers ?? question.answer;

        // Nur Frage 8 erhält Tippfehlertoleranz.
        const maxTypos = question.maxTypos ?? 0;

        const isCorrect = isCorrectAnswer(
            userAnswer,
            expectedAnswers,
            { maxTypos }
        );

        if (isCorrect) {
            elf.setMessage(elfMessages.correct);

            feedback.textContent =
                "🎅 Uiuiui, Petra! Des hosch aber schnell gwusst!";

            feedback.className = "feedback-success";

            input.disabled = true;
            button.disabled = true;

            // Nach 1,5 Sekunden automatisch weiter
            window.setTimeout(() => {
                onCorrectAnswer();
            }, 1500);

        } else {
            elf.setMessage(elfMessages.incorrect);

            feedback.textContent =
                "🧝 Ojeee, Petra! Des war wohl nix. Probier's no amol!";

            feedback.className = "feedback-error";

            input.focus();
            input.select();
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

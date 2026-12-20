
// @vitest-environment jsdom

import { describe, it, expect, beforeEach } from "vitest";
import { createQuizController } from "../src/services/quizController.js";
import { questions } from "../src/data/questions.js";

describe("Vollständiger Quizablauf", () => {

    let app;
    let quiz;

    beforeEach(() => {
        document.body.replaceChildren();

        app = document.createElement("main");
        document.body.append(app);

        quiz = createQuizController(app, questions);
    });

    it("startet mit Frage 1", () => {
        quiz.start();

        expect(app.textContent).toContain("Frage 1 von 10");
        expect(app.textContent).toContain(questions[0].question);
    });

    it("verhindert das Weiterkommen bei falscher Antwort", () => {
        quiz.start();

        const input = app.querySelector("#answer-input");
        input.value = "Falsche Antwort";

        app.querySelector("form").requestSubmit();

        expect(app.textContent).toContain("Frage 1 von 10");
        expect(app.querySelector(".next-button")).toBeNull();
    });

    it("wechselt nach richtiger Antwort zur nächsten Frage", () => {
        quiz.start();

        app.querySelector("#answer-input").value = questions[0].answer;
        app.querySelector("form").requestSubmit();

        app.querySelector(".next-button").click();

        expect(app.textContent).toContain("Frage 2 von 10");
        expect(app.textContent).toContain(questions[1].question);
    });

    it("zeigt nach zehn richtigen Antworten das Finale", () => {
        quiz.start();

        for (const question of questions) {
            app.querySelector("#answer-input").value = question.answer;
            app.querySelector("form").requestSubmit();
            app.querySelector(".next-button").click();
        }

        expect(app.textContent).toContain(
            "Hots Chrischtkindl eppa wos auf da Terassn liegn lossn?"
        );

        expect(app.querySelector("#answer-input")).toBeNull();
    });
});

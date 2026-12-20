
/**
 * Integrationstests für die Quiznavigation.
 *
 * Testet:
 * - Start bei Frage 1
 * - Kein Weiterkommen bei falscher Antwort
 * - Automatischer Wechsel zur nächsten Frage
 * - Vollständiger Spielablauf bis zum Finale
 *
 * @vitest-environment jsdom
 */

import {
    describe,
    it,
    expect,
    vi,
    beforeEach,
    afterEach
} from "vitest";

import { createQuizController } from "../src/services/quizController.js";
import { questions } from "../src/data/questions.js";

describe("Vollständiger Quizablauf", () => {

    let app;
    let quiz;

    beforeEach(() => {
        // DOM zurücksetzen
        document.body.replaceChildren();

        // Zeit simulieren
        vi.useFakeTimers();

        app = document.createElement("main");
        app.id = "app";

        document.body.append(app);

        quiz = createQuizController(app, questions);
    });

    afterEach(() => {
        vi.clearAllTimers();
        vi.useRealTimers();

        document.body.replaceChildren();
    });

    it("startet mit Frage 1", () => {
        quiz.start();

        expect(app.textContent).toContain(
            "Frage 1 von 10"
        );

        expect(app.textContent).toContain(
            questions[0].question
        );
    });

    it("verhindert das Weiterkommen bei falscher Antwort", () => {
        quiz.start();

        const input = app.querySelector("#answer-input");
        const form = app.querySelector("form");

        input.value = "Falsche Antwort";
        form.requestSubmit();

        // Auch nach 1,5 Sekunden darf kein Wechsel erfolgen
        vi.advanceTimersByTime(1500);

        expect(app.textContent).toContain(
            "Frage 1 von 10"
        );

        expect(input.disabled).toBe(false);
    });

    it("wechselt nach richtiger Antwort automatisch zu Frage 2", () => {
        quiz.start();

        const input = app.querySelector("#answer-input");
        const form = app.querySelector("form");

        input.value = questions[0].answer;
        form.requestSubmit();

        // Vor Ablauf bleibt Frage 1 sichtbar
        expect(app.textContent).toContain(
            "Frage 1 von 10"
        );

        // Zeit simulieren
        vi.advanceTimersByTime(1500);

        // Jetzt muss Frage 2 erscheinen
        expect(app.textContent).toContain(
            "Frage 2 von 10"
        );

        expect(app.textContent).toContain(
            questions[1].question
        );
    });

    it("zeigt nach zehn richtigen Antworten das Finale", () => {
        quiz.start();

        // Alle zehn Fragen automatisiert beantworten
        for (const question of questions) {

            const input = app.querySelector("#answer-input");
            const form = app.querySelector("form");

            expect(input).not.toBeNull();
            expect(form).not.toBeNull();

            input.value = question.answer;

            form.requestSubmit();

            // Automatische Navigation auslösen
            vi.advanceTimersByTime(1500);
        }

        // Abschlussseite überprüfen
        expect(app.textContent).toContain(
            "Hots Chrischtkindl eppa wos auf da Terassn liegn lossn?"
        );

        // Im Finale darf kein Antwortfeld mehr sein
        expect(
            app.querySelector("#answer-input")
        ).toBeNull();

        // Wichtel muss im Finale vorhanden sein
        expect(
            app.querySelector(".elf__figure")
        ).not.toBeNull();
    });

});

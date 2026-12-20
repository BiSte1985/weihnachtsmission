
/**
 * Komponententests für den Quizbildschirm.
 *
 * Testet:
 * - Anzeige der Frage
 * - Falsche Antworten
 * - Richtige Antworten
 * - Automatische Navigation nach 1,5 Sekunden
 * - Verhalten bei der letzten Frage
 * - Dynamische Wichtelsprüche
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

import { createQuizScreen } from "../src/components/QuizScreen.js";

describe("QuizScreen", () => {

    const testQuestion = {
        id: 1,
        question: "Was fällt im Winter vom Himmel?",
        answer: "Schnee"
    };

    let screen;
    let onCorrectAnswer;

    beforeEach(() => {
        document.body.replaceChildren();

        // Zeitsteuerung für Tests simulieren
        vi.useFakeTimers();

        // Callback überwachen
        onCorrectAnswer = vi.fn();

        screen = createQuizScreen(
            testQuestion,
            0,
            10,
            onCorrectAnswer
        );

        document.body.append(screen);
    });

    afterEach(() => {
        // Timer bereinigen
        vi.clearAllTimers();
        vi.useRealTimers();

        document.body.replaceChildren();
    });

    it("zeigt die erste Frage korrekt an", () => {
        expect(screen.textContent).toContain(
            "Was fällt im Winter vom Himmel?"
        );

        expect(screen.textContent).toContain(
            "Frage 1 von 10"
        );
    });

    it("zeigt bei falscher Antwort eine Fehlermeldung", () => {
        const input = screen.querySelector("#answer-input");
        const form = screen.querySelector("form");

        input.value = "Regen";
        form.requestSubmit();

        expect(screen.textContent).toContain(
            "Probier's no amol!"
        );

        vi.advanceTimersByTime(1500);

        expect(onCorrectAnswer).not.toHaveBeenCalled();
    });

    it("deaktiviert das Eingabefeld bei richtiger Antwort", () => {
        const input = screen.querySelector("#answer-input");
        const form = screen.querySelector("form");
        const button = form.querySelector("button");

        input.value = "Schnee";
        form.requestSubmit();

        expect(input.disabled).toBe(true);
        expect(button.disabled).toBe(true);
    });

    it("navigiert erst nach 1,5 Sekunden weiter", () => {
        const input = screen.querySelector("#answer-input");
        const form = screen.querySelector("form");

        input.value = "Schnee";
        form.requestSubmit();

        // Unmittelbar danach darf nichts passieren
        expect(onCorrectAnswer).not.toHaveBeenCalled();

        // Nach 1499 ms ebenfalls noch nicht
        vi.advanceTimersByTime(1499);

        expect(onCorrectAnswer).not.toHaveBeenCalled();

        // Nach insgesamt 1500 ms wird navigiert
        vi.advanceTimersByTime(1);

        expect(onCorrectAnswer).toHaveBeenCalledTimes(1);
    });

    it("verwendet auch bei der letzten Frage automatische Navigation", () => {
        const lastScreen = createQuizScreen(
            testQuestion,
            9,
            10,
            onCorrectAnswer
        );

        document.body.replaceChildren(lastScreen);

        lastScreen.querySelector("#answer-input").value = "Schnee";
        lastScreen.querySelector("form").requestSubmit();

        expect(onCorrectAnswer).not.toHaveBeenCalled();

        vi.advanceTimersByTime(1500);

        expect(onCorrectAnswer).toHaveBeenCalledTimes(1);
    });

    it("ändert den Wichtelspruch bei falscher Antwort", () => {
        const input = screen.querySelector("#answer-input");
        const form = screen.querySelector("form");

        input.value = "Regen";
        form.requestSubmit();

        const bubble = screen.querySelector(".elf__bubble");

        expect(bubble.textContent).toContain(
            "Ojeee, Petra!"
        );
    });

    it("gratuliert bei richtiger Antwort", () => {
        const input = screen.querySelector("#answer-input");
        const form = screen.querySelector("form");

        input.value = "Schnee";
        form.requestSubmit();

        const bubble = screen.querySelector(".elf__bubble");

        expect(bubble.textContent).toContain(
            "Jössas, des hosch gwusst!"
        );
    });

});

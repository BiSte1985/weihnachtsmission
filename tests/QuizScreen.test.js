
/**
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
        vi.useFakeTimers();

        onCorrectAnswer = vi.fn();

        screen = createQuizScreen(
            testQuestion,
            0,
            11,
            onCorrectAnswer
        );

        document.body.append(screen);
    });

    afterEach(() => {
        vi.clearAllTimers();
        vi.useRealTimers();
        document.body.replaceChildren();
    });

    it("zeigt die erste Frage korrekt an", () => {
        expect(screen.textContent).toContain(
            "Was fällt im Winter vom Himmel?"
        );

        expect(screen.textContent).toContain(
            "Frage 1 von 11"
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

        expect(onCorrectAnswer).not.toHaveBeenCalled();

        vi.advanceTimersByTime(1499);

        expect(onCorrectAnswer).not.toHaveBeenCalled();

        vi.advanceTimersByTime(1);

        expect(onCorrectAnswer).toHaveBeenCalledTimes(1);
    });

    it("navigiert auch bei der letzten Frage automatisch", () => {
        const lastScreen = createQuizScreen(
            testQuestion,
            10,
            11,
            onCorrectAnswer
        );

        document.body.replaceChildren(lastScreen);

        lastScreen.querySelector("#answer-input").value = "Schnee";
        lastScreen.querySelector("form").requestSubmit();

        vi.advanceTimersByTime(1500);

        expect(onCorrectAnswer).toHaveBeenCalledTimes(1);
    });

    it("zeigt den Wichtelspruch bei falscher Antwort", () => {
        const input = screen.querySelector("#answer-input");
        const form = screen.querySelector("form");

        input.value = "Regen";
        form.requestSubmit();

        expect(
            screen.querySelector(".elf__bubble").textContent
        ).toContain("Ojeee, Petra!");
    });

    it("akzeptiert typische Tippfehler bei Frage 8", () => {
        const typoQuestion = {
            id: 8,
            question: "Legasthenie?",
            answer: "Legasthenie",
            maxTypos: 2
        };

        const typoScreen = createQuizScreen(
            typoQuestion,
            7,
            11,
            onCorrectAnswer
        );

        document.body.replaceChildren(typoScreen);

        typoScreen.querySelector("#answer-input").value =
            "Legastenie";

        typoScreen.querySelector("form").requestSubmit();

        vi.advanceTimersByTime(1500);

        expect(onCorrectAnswer).toHaveBeenCalledTimes(1);
    });

    it("gratuliert bei richtiger Antwort", () => {
        const input = screen.querySelector("#answer-input");
        const form = screen.querySelector("form");

        input.value = "Schnee";
        form.requestSubmit();

        expect(
            screen.querySelector(".elf__bubble").textContent
        ).toContain("Jössas, des hosch gwusst!");
    });


    it("startet bei richtiger Antwort die Erfolgsanimation", () => {
        const input = screen.querySelector("#answer-input");
        const form = screen.querySelector("form");

        input.value = "Schnee";
        form.requestSubmit();

        expect(screen.classList.contains("quiz-correct")).toBe(true);
        expect(screen.textContent).toContain("BRAVO, PETRA!");

        vi.advanceTimersByTime(1500);

        expect(onCorrectAnswer).toHaveBeenCalledTimes(1);
    });

    it("rüttelt bei falscher Antwort und erlaubt einen neuen Versuch", () => {
        const input = screen.querySelector("#answer-input");
        const form = screen.querySelector("form");

        input.value = "Regen";
        form.requestSubmit();

        expect(screen.classList.contains("quiz-shake")).toBe(true);
        expect(input.classList.contains("quiz-input-error")).toBe(true);
        expect(input.disabled).toBe(false);

        expect(onCorrectAnswer).not.toHaveBeenCalled();
    });


});

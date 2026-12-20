
// @vitest-environment jsdom

import {
    describe,
    it,
    expect,
    vi,
    beforeEach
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

        onCorrectAnswer = vi.fn();

        screen = createQuizScreen(
            testQuestion,
            0,
            10,
            onCorrectAnswer
        );

        document.body.append(screen);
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

        expect(onCorrectAnswer).not.toHaveBeenCalled();
    });

    it("zeigt bei richtiger Antwort den Weiter-Button", () => {
        const input = screen.querySelector("#answer-input");
        const form = screen.querySelector("form");

        input.value = "Schnee";

        form.requestSubmit();

        const nextButton = screen.querySelector(".next-button");

        expect(nextButton).not.toBeNull();
        expect(input.disabled).toBe(true);
    });

    it("führt nach richtiger Antwort den Callback aus", () => {
        const input = screen.querySelector("#answer-input");
        const form = screen.querySelector("form");

        input.value = "Schnee";

        form.requestSubmit();

        const nextButton = screen.querySelector(".next-button");

        nextButton.click();

        expect(onCorrectAnswer).toHaveBeenCalledTimes(1);
    });

    it("zeigt bei der letzten Frage den Überraschungsbutton", () => {
        const lastScreen = createQuizScreen(
            testQuestion,
            9,
            10,
            onCorrectAnswer
        );

        document.body.replaceChildren(lastScreen);

        lastScreen.querySelector("#answer-input").value = "Schnee";
        lastScreen.querySelector("form").requestSubmit();

        expect(
            lastScreen.querySelector(".next-button").textContent
        ).toContain("Überraschung öffnen");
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

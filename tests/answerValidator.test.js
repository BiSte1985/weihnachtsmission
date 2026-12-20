
import { describe, it, expect } from "vitest";

import {
    isCorrectAnswer,
    normalizeAnswer
} from "../src/services/answerValidator.js";

import { questions } from "../src/data/questions.js";

describe("Antwortprüfung", () => {

    it("akzeptiert die richtige Antwort", () => {
        expect(isCorrectAnswer("Schnee", "Schnee")).toBe(true);
    });

    it("ignoriert Groß- und Kleinschreibung", () => {
        expect(isCorrectAnswer("SCHNEE", "Schnee")).toBe(true);
        expect(isCorrectAnswer("schnee", "Schnee")).toBe(true);
    });

    it("ignoriert Leerzeichen am Anfang und Ende", () => {
        expect(isCorrectAnswer(" Schnee ", "Schnee")).toBe(true);
    });

    it("lehnt falsche Antworten ab", () => {
        expect(isCorrectAnswer("Regen", "Schnee")).toBe(false);
    });

    it("lehnt leere Antworten ab", () => {
        expect(isCorrectAnswer("", "Schnee")).toBe(false);
        expect(isCorrectAnswer("   ", "Schnee")).toBe(false);
    });

    it("behandelt Umlaute korrekt", () => {
        expect(isCorrectAnswer("KÄSE", "Käse")).toBe(true);
    });

    it("normalisiert mehrere Leerzeichen", () => {
        expect(normalizeAnswer("  Frohe   Weihnachten  "))
            .toBe("frohe weihnachten");
    });

    it("akzeptiert Großschreibung bei Petras Fragen", () => {
        expect(
            isCorrectAnswer("HEILIGABEND", "Heiligabend")
        ).toBe(true);

        expect(
            isCorrectAnswer("ALL YOU HAVE TO DO IS CALL",
                "All you have to do is call")
        ).toBe(true);
    });

    it("akzeptiert alle sieben Wichtel-Namen", () => {
        const allowed = questions[9].answers;

        for (const name of allowed) {
            expect(
                isCorrectAnswer(name.toUpperCase(), allowed)
            ).toBe(true);
        }

        expect(
            isCorrectAnswer("Unbekannt", allowed)
        ).toBe(false);
    });

    it("akzeptiert Tippfehler bei Legasthenie", () => {
        const expected = "Legasthenie";
        const options = { maxTypos: 2 };

        expect(
            isCorrectAnswer("Legastenie", expected, options)
        ).toBe(true);

        expect(
            isCorrectAnswer("Legasthnie", expected, options)
        ).toBe(true);

        expect(
            isCorrectAnswer("Legastheni", expected, options)
        ).toBe(true);

        expect(
            isCorrectAnswer("Dyskalkulie", expected, options)
        ).toBe(false);
    });

    it("erlaubt bei anderen Fragen keine Tippfehler", () => {
        expect(
            isCorrectAnswer("Raclete", "Raclette")
        ).toBe(false);
    });

    it("enthält genau elf Fragen", () => {
        expect(questions).toHaveLength(11);
    });

});

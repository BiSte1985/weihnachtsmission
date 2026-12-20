
import { describe, it, expect } from "vitest";

import {
    isCorrectAnswer,
    normalizeAnswer
} from "../src/services/answerValidator.js";

describe("Antwortprüfung", () => {

    it("akzeptiert die richtige Antwort", () => {
        expect(isCorrectAnswer("Schnee", "Schnee")).toBe(true);
    });

    it("ignoriert Groß- und Kleinschreibung", () => {
        expect(isCorrectAnswer("SCHNEE", "Schnee")).toBe(true);
    });

    it("ignoriert Leerzeichen am Anfang und Ende", () => {
        expect(isCorrectAnswer(" Schnee ", "Schnee")).toBe(true);
    });

    it("lehnt eine falsche Antwort ab", () => {
        expect(isCorrectAnswer("Regen", "Schnee")).toBe(false);
    });

    it("akzeptiert keine leere Antwort", () => {
        expect(isCorrectAnswer("", "Schnee")).toBe(false);
    });

    it("behält Umlaute korrekt bei", () => {
        expect(isCorrectAnswer("KÄSE", "Käse")).toBe(true);
    });

    it("normalisiert mehrere Leerzeichen", () => {
        expect(normalizeAnswer("  Frohe   Weihnachten  "))
            .toBe("frohe weihnachten");
    });

});

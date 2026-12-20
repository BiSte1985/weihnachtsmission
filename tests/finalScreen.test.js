
/**
 * @vitest-environment jsdom
 */

import { describe, it, expect } from "vitest";
import { createFinalScreen } from "../src/components/FinalScreen.js";
import { elfMessages } from "../src/data/elfMessages.js";

describe("Weihnachtsfinale", () => {

    it("zeigt die Abschlussnachricht für Petra", () => {
        const screen = createFinalScreen();

        expect(screen.textContent).toContain(
            "Geschafft, Petra!"
        );

        expect(screen.textContent).toContain(
            elfMessages.finale
        );

        expect(screen.textContent).toContain(
            "Alle elf Herausforderungen gemeistert!"
        );
    });

    it("zeigt den Wichtel im Finale", () => {
        const screen = createFinalScreen();

        expect(
            screen.querySelector(".elf__figure")
        ).not.toBeNull();

        expect(
            screen.querySelector(".elf__bubble")
        ).not.toBeNull();
    });

});

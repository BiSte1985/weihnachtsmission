
/**
 * Vereinheitlicht eine Antwort für den Vergleich.
 *
 * @param {string} value - Die eingegebene Antwort
 * @returns {string} Normalisierte Antwort
 */
export function normalizeAnswer(value) {
    return value
        .trim()
        .normalize("NFC")
        .toLocaleLowerCase("de-AT")
        .replace(/\s+/g, " ");
}

/**
 * Prüft, ob die eingegebene Antwort richtig ist.
 *
 * @param {string} input - Petras Eingabe
 * @param {string} expected - Erwartete Antwort
 * @returns {boolean}
 */
export function isCorrectAnswer(input, expected) {
    return normalizeAnswer(input) === normalizeAnswer(expected);
}

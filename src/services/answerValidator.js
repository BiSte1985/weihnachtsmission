
/**
 * Vereinheitlicht Antworten:
 * - Groß-/Kleinschreibung ignorieren
 * - Leerzeichen am Rand entfernen
 * - Mehrfache Leerzeichen zusammenfassen
 */
export function normalizeAnswer(value) {
    return String(value)
        .trim()
        .normalize("NFC")
        .toLocaleLowerCase("de-AT")
        .replace(/\s+/g, " ");
}

/**
 * Berechnet die Levenshtein-Distanz zweier Texte.
 */
function editDistance(a, b) {
    const previous = Array.from(
        { length: b.length + 1 },
        (_, index) => index
    );

    for (let i = 1; i <= a.length; i++) {
        let diagonal = previous[0];

        previous[0] = i;

        for (let j = 1; j <= b.length; j++) {
            const above = previous[j];

            previous[j] = Math.min(
                previous[j] + 1,
                previous[j - 1] + 1,
                diagonal + (a[i - 1] === b[j - 1] ? 0 : 1)
            );

            diagonal = above;
        }
    }

    return previous[b.length];
}

/**
 * Überprüft die eingegebene Antwort.
 *
 * expected:
 * - String für eine richtige Antwort
 * - Array für mehrere erlaubte Antworten
 *
 * maxTypos:
 * - 0 = nur exakte Übereinstimmung
 * - 2 = bis zu zwei Schreibfehler erlaubt
 */
export function isCorrectAnswer(
    input,
    expected,
    { maxTypos = 0 } = {}
) {
    const actual = normalizeAnswer(input);

    if (!actual) {
        return false;
    }

    const acceptedAnswers = Array.isArray(expected)
        ? expected
        : [expected];

    return acceptedAnswers.some((answer) => {
        const normalized = normalizeAnswer(answer);

        if (actual === normalized) {
            return true;
        }

        return maxTypos > 0 &&
            editDistance(actual, normalized) <= maxTypos;
    });
}

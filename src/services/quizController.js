
import { createQuizScreen } from "../components/QuizScreen.js";
import { createFinalScreen } from "../components/FinalScreen.js";

/**
 * Erstellt die Navigation für das Weihnachtsquiz.
 *
 * @param {HTMLElement} app
 * @param {Array} questions
 */
export function createQuizController(app, questions) {

    function showQuestion(index) {
        if (index >= questions.length) {
            showFinalScreen();
            return;
        }

        const screen = createQuizScreen(
            questions[index],
            index,
            questions.length,
            () => showQuestion(index + 1)
        );

        app.replaceChildren(screen);
    }


    function showFinalScreen() {
        const finalScreen = createFinalScreen();

        app.replaceChildren(finalScreen);
    }

    return {
        start() {
            showQuestion(0);
        }
    };
}

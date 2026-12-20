export function createElfCharacter(initialMessage = "") {
    const wrapper = document.createElement("div");
    wrapper.className = "elf";

    const figure = document.createElement("div");
    figure.className = "elf__figure";
    figure.setAttribute("aria-hidden", "true");

    figure.innerHTML = `
        <svg
            class="elf__svg"
            viewBox="0 0 220 260"
            xmlns="http://www.w3.org/2000/svg"
            role="img"
            aria-label="Tiroler Weihnachtswichtel"
        >
            <!-- Mütze -->
            <path
                d="M72 78 C82 28, 155 18, 174 86 L138 96 C133 69, 98 66, 88 92 Z"
                fill="#b32025"
            />
            <circle cx="176" cy="88" r="12" fill="#fff8e9" />

            <!-- Kopf -->
            <circle cx="110" cy="110" r="48" fill="#f2c9a5" />

            <!-- Ohren -->
            <ellipse cx="61" cy="112" rx="10" ry="18" fill="#f2c9a5" />
            <ellipse cx="159" cy="112" rx="10" ry="18" fill="#f2c9a5" />

            <!-- Augen -->
            <circle cx="94" cy="105" r="4" fill="#17352c" />
            <circle cx="126" cy="105" r="4" fill="#17352c" />

            <!-- Nase -->
            <ellipse cx="110" cy="118" rx="6" ry="8" fill="#e8b894" />

            <!-- Mund -->
            <path
                d="M98 134 Q110 144 122 134"
                stroke="#9b4b47"
                stroke-width="3"
                fill="none"
                stroke-linecap="round"
            />

            <!-- Bart -->
            <path
                d="M78 138
                   Q70 178 90 198
                   Q102 212 110 198
                   Q118 212 130 198
                   Q150 178 142 138 Z"
                fill="#fff8e9"
            />

            <!-- Körper / Joppe -->
            <path
                d="M74 182
                   Q110 162 146 182
                   L156 244
                   L64 244 Z"
                fill="#2f7a4e"
            />

            <!-- Kragen -->
            <path
                d="M88 178 Q110 194 132 178"
                stroke="#d4ad60"
                stroke-width="6"
                fill="none"
                stroke-linecap="round"
            />

            <!-- Gürtel -->
            <rect x="70" y="212" width="80" height="12" rx="6" fill="#5b3420" />
            <rect x="102" y="209" width="16" height="18" rx="3" fill="#d4ad60" />

            <!-- Arme -->
            <ellipse cx="60" cy="205" rx="14" ry="28" fill="#2f7a4e" transform="rotate(18 60 205)" />
            <ellipse cx="160" cy="205" rx="14" ry="28" fill="#2f7a4e" transform="rotate(-18 160 205)" />

            <!-- Hände -->
            <circle cx="52" cy="228" r="8" fill="#f2c9a5" />
            <circle cx="168" cy="228" r="8" fill="#f2c9a5" />
        </svg>
    `;

    const bubble = document.createElement("div");
    bubble.className = "elf__bubble";
    bubble.textContent = initialMessage;
    bubble.setAttribute("aria-live", "polite");



    wrapper.append(figure, bubble);

    return {
        element: wrapper,

        setMessage(message) {
            bubble.textContent = message;
        }
    };
}

import { tsParticles } from "@tsparticles/engine";
import { loadSnowPreset } from "@tsparticles/preset-snow";

export async function initializeSnow() {

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reducedMotion) {
        return;
    }

    await loadSnowPreset(tsParticles);

    await tsParticles.load({
        id: "tsparticles",
        options: {
            preset: "snow",
            fullScreen: {
                enable: false
            },
            particles: {
                number: {
                    value: 65
                },
                move: {
                    speed: 1.5
                },
                size: {
                    value: {
                        min: 1,
                        max: 4
                    }
                }
            }
        }
    });
}

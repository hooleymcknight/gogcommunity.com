import type { CSSProperties } from "react";
import "../styles/fae-fonts.css";
import "../styles/fae-sky.css";

type SkyStyle = CSSProperties & Record<`--${string}`, string>;

// Golden-ratio style spread: same numbers on server and client, so no hydration mismatch.
const SPREAD: number[] = [0.6180339887, 0.7548776662, 0.5698402910, 0.8191725134, 0.4301597090];

function rand(index: number, axis: number): number {
    const n: number = (index + 1) * SPREAD[axis % SPREAD.length];
    return n - Math.floor(n);
}

const SPARKLE_COLORS: string[] = ["#ffffff", "#ffb3e6", "#d9c2ff", "#bfe3ff"];
const WISP_COLORS: string[] = ["#ffb3e6", "#d9c2ff", "#bfe3ff", "#ffffff"];

const SPARKLE_COUNT: number = 14;
const MOON_COUNT: number = 5;
const WISP_COUNT: number = 22;

export default function FaeSky() {
    const sparkles: SkyStyle[] = Array.from({ length: SPARKLE_COUNT }, (_, i: number): SkyStyle => ({
        "--x": `${(rand(i, 0) * 96 + 2).toFixed(1)}%`,
        "--y": `${(rand(i, 1) * 96 + 2).toFixed(1)}%`,
        "--size": `${(8 + rand(i, 2) * 14).toFixed(0)}px`,
        "--dur": `${(3 + rand(i, 3) * 4).toFixed(1)}s`,
        "--delay": `-${(rand(i, 4) * 6).toFixed(1)}s`,
        "--color": SPARKLE_COLORS[i % SPARKLE_COLORS.length],
    }));

    const moons: SkyStyle[] = Array.from({ length: MOON_COUNT }, (_, i: number): SkyStyle => ({
        "--x": `${(rand(i + 3, 0) * 90 + 3).toFixed(1)}%`,
        "--y": `${(rand(i + 3, 1) * 85 + 3).toFixed(1)}%`,
        "--size": `${(26 + rand(i, 2) * 26).toFixed(0)}px`,
        "--dur": `${(6 + rand(i, 3) * 5).toFixed(1)}s`,
        "--delay": `-${(rand(i, 4) * 8).toFixed(1)}s`,
        "--rot": `${(rand(i, 1) * 80 - 40).toFixed(0)}deg`,
        "--color": "#fff3c4",
    }));

    const wisps: SkyStyle[] = Array.from({ length: WISP_COUNT }, (_, i: number): SkyStyle => ({
        "--x": `${(rand(i + 1, 0) * 90).toFixed(1)}%`,
        "--y": `${(rand(i + 2, 1) * 92 + 3).toFixed(1)}%`,
        "--size": `${(7 + rand(i, 2) * 9).toFixed(0)}px`,
        "--dur": `${(8 + rand(i, 3) * 7).toFixed(1)}s`,
        "--delay": `-${(rand(i, 4) * 14).toFixed(1)}s`,
        "--color": WISP_COLORS[i % WISP_COLORS.length],
    }));

    return (
        <div className="fae-sky" aria-hidden="true">
            {wisps.map((style: SkyStyle, i: number) => <span key={`wisp-${i}`} className="fae-wisp" style={style} />)}
            {moons.map((style: SkyStyle, i: number) => <span key={`moon-${i}`} className="fae-moon" style={style} />)}
            {sparkles.map((style: SkyStyle, i: number) => <span key={`sparkle-${i}`} className="fae-sparkle" style={style} />)}
        </div>
    );
}

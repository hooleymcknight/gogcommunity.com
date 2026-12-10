import { Caveat } from "next/font/google";
import "../styles/fae-title.css";

const handwriting = Caveat({
    subsets: ["latin"],
    weight: ["700"],
    variable: "--font-title-hand",
});

export default function FaeTitle() {
    return (
        <div className={`fae-title ${handwriting.variable}`}>
            <h1 className="fae-title-text fae-mossy">Happy birthday, Faye!</h1>
            <svg className="fae-title-vine" viewBox="0 0 300 26" aria-hidden="true">
                <path d="M6 14 C50 2 90 24 150 13 C210 2 250 24 294 12" fill="none" stroke="#7fa268" strokeWidth="3" strokeLinecap="round" />
                <g fill="#8fb37a">
                    <ellipse cx="48" cy="7" rx="8" ry="3.5" transform="rotate(-30 48 7)" />
                    <ellipse cx="96" cy="21" rx="8" ry="3.5" transform="rotate(30 96 21)" />
                    <ellipse cx="150" cy="7" rx="8" ry="3.5" transform="rotate(-25 150 7)" />
                    <ellipse cx="204" cy="20" rx="8" ry="3.5" transform="rotate(28 204 20)" />
                    <ellipse cx="252" cy="8" rx="8" ry="3.5" transform="rotate(-30 252 8)" />
                </g>
            </svg>
        </div>
    );
}

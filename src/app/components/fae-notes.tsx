import { Caveat } from "next/font/google";
import { FAYE_NOTES } from "../../data/faye-notes";
import type { FayeNote } from "../../data/faye-notes";
import FaeEmojiText from "./fae-emoji-text";
import FaeMoss, { FaeMossFilter } from "./fae-moss";
import "../styles/fae-fonts.css";
import "../styles/fae-notes.css";

const handwriting = Caveat({
    subsets: ["latin"],
    weight: ["500", "700"],
    variable: "--font-hand",
});

export default function FaeNotes() {
    return (
        <section className={`fae-notes ${handwriting.variable}`} aria-label="Birthday notes for Faye">
            <p className="fae-subtitle">you make our community a magical place</p>

            <FaeMossFilter />
            <ul className="fae-note-list">
                {FAYE_NOTES.map((note: FayeNote, i: number) => (
                    <li key={note.name} className="fae-note">
                        <FaeMoss variant={i} />
                        <p className="fae-note-text fae-mossy"><FaeEmojiText text={note.text} /></p>
                        <span className="fae-note-name">{note.name}</span>
                    </li>
                ))}
            </ul>
        </section>
    );
}

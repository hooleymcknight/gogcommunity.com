import type { ReactNode } from "react";
import EMOJI_JSON from "../../data/faefolk11/discord_emoji_key.json";

interface EmojiEntry {
    svg_src: string;
}

interface KnownEmoji {
    name: string;
    file: string; // e.g. "f7750b45770701de.svg", the last part of svg_src
}

const EMOJI_KEY: Record<string, EmojiEntry> = EMOJI_JSON;

// Look names up with underscores removed, so ":heartpulse:" finds "heart_pulse".
// The image is the saved file public/emoji/<file>, named like the end of each svg_src link.
const EMOJI_BY_LOOSE_NAME: Map<string, KnownEmoji> = new Map<string, KnownEmoji>(
    Object.entries(EMOJI_KEY).map(([name, entry]: [string, EmojiEntry]): [string, KnownEmoji] => [
        name.replace(/_/g, "").toLowerCase(),
        { name, file: entry.svg_src.split("/").pop() ?? "" },
    ]),
);

// Matches Discord-style shortcodes like :tada: or :people_hugging:
const SHORTCODE: RegExp = /(:[a-z0-9_]+:)/gi;

interface FaeEmojiTextProps {
    text: string;
}

// Renders text, swapping any known :shortcode: for its SVG. Unknown shortcodes stay as plain text.
export default function FaeEmojiText({ text }: FaeEmojiTextProps) {
    const parts: string[] = text.split(SHORTCODE);

    const nodes: ReactNode[] = parts.map((part: string, i: number): ReactNode => {
        const isShortcode: boolean = part.length > 2 && part.startsWith(":") && part.endsWith(":");
        if (!isShortcode) return part;

        const typedName: string = part.slice(1, -1);
        const known: KnownEmoji | undefined = EMOJI_BY_LOOSE_NAME.get(typedName.replace(/_/g, "").toLowerCase());
        if (!known) return part;

        return (
            // eslint-disable-next-line @next/next/no-img-element
            <img
                key={`${known.name}-${i}`}
                className="fae-emoji"
                src={`/emoji/${known.file}`}
                alt={known.name.replace(/_/g, " ")}
                draggable={false}
            />
        );
    });

    return <>{nodes}</>;
}

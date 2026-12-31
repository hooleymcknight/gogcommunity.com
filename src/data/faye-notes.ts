// Faye's birthday notes. The notes themselves live in data/faefolk11/bday_notes.json (never edited by code).
// This file only decides the ORDER they appear in on the page, top to bottom.

import NOTES_JSON from "./faefolk11/bday_notes.json";

interface RawNote {
    from: string;
    note: string;
}

export interface FayeNote {
    name: string;
    text: string;
}

// Names are the "from" values in bday_notes.json. Newest friends first, closest and longest-known last.
// To reorder, move a name up or down. A "from" that isn't listed here shows up at the very top.
const NOTE_ORDER: string[] = [
    // newest friends
    "Lynne",
    "Takumashii",
    "Anythingstrat",
    "Vlad",
    "IndigoContinuum72",
    "Chef Nova",
    "SiriaBee",
    "FaeInSalem",
    "MikeMontana7",
    "AllyCat",
    "kirstensavory",
    "Prajwal",
    "loreaxe253",
    "SummerRaeArt", // still new, a little less new
    // close new friends
    "hollyn",
    "Proji", // the closest of the new group
    // longer-term friends
    "unoriginalcam",
    "DankerAnthony", // known Faye a long time
    "Ehkad",
    "lordfatherdan",
];

const RAW_NOTES: RawNote[] = NOTES_JSON;

function rank(from: string): number {
    return NOTE_ORDER.indexOf(from); // -1 (not listed) sorts to the top
}

export const FAYE_NOTES: FayeNote[] = RAW_NOTES
    .map((raw: RawNote): FayeNote => ({ name: raw.from, text: raw.note }))
    .sort((a: FayeNote, b: FayeNote): number => rank(a.name) - rank(b.name));

// Fuzzy moss that grows along the top edge of a note box, with a bigger patch on one corner.
// Built from layered clumps of tiny circles in four greens, roughened by an SVG filter.
// All the random numbers come from a seed, so the server and browser draw identical moss.

interface MossCircle {
    cx: number;
    cy: number;
    r: number;
    fill: string;
}

interface MossLayer {
    fill: string;
    count: number;
    min: number;
    max: number;
    dy: number;
}

const WIDTH: number = 440;

// dark shadow green at the back, pale highlights on top
const LAYERS: MossLayer[] = [
    { fill: "#4a6b30", count: 46, min: 5, max: 9, dy: 6 },
    { fill: "#6d8f3f", count: 56, min: 3.5, max: 7, dy: 3 },
    { fill: "#8aab55", count: 60, min: 2.5, max: 5, dy: 0 },
    { fill: "#b4cd86", count: 40, min: 1.2, max: 2.6, dy: -3 },
];

function makeRandom(seed: number): () => number {
    let state: number = seed;
    return (): number => {
        state = (state * 9301 + 49297) % 233280;
        return state / 233280;
    };
}

function buildMoss(seed: number): MossCircle[] {
    const random: () => number = makeRandom(seed);
    const circles: MossCircle[] = [];

    // the strip along the top edge
    for (const layer of LAYERS) {
        for (let k: number = 0; k < layer.count; k++) {
            circles.push({
                cx: random() * (WIDTH * 0.78) + 8,
                cy: 22 + layer.dy + (random() - 0.5) * 10,
                r: layer.min + random() * (layer.max - layer.min),
                fill: layer.fill,
            });
        }
    }

    // the bigger patch on the left corner
    for (const layer of LAYERS) {
        for (let k: number = 0; k < layer.count * 0.5; k++) {
            const angle: number = random() * Math.PI * 2;
            const distance: number = random() * 20;
            circles.push({
                cx: 26 + Math.cos(angle) * distance,
                cy: 30 + Math.sin(angle) * distance * 0.9,
                r: layer.min + random() * (layer.max - layer.min),
                fill: layer.fill,
            });
        }
    }

    return circles;
}

// A few different growths so neighboring notes don't match.
const VARIANTS: MossCircle[][] = [7, 19, 31, 43].map(buildMoss);

// Put this once on the page. Every moss svg points at it.
export function FaeMossFilter() {
    return (
        <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
            <defs>
                <filter id="fae-moss-fuzz" x="-10%" y="-30%" width="120%" height="160%">
                    <feTurbulence type="fractalNoise" baseFrequency="0.7" numOctaves="2" seed="4" result="noise" />
                    <feDisplacementMap in="SourceGraphic" in2="noise" scale="7" />
                </filter>
            </defs>
        </svg>
    );
}

interface FaeMossProps {
    variant: number;
}

export default function FaeMoss({ variant }: FaeMossProps) {
    const circles: MossCircle[] = VARIANTS[variant % VARIANTS.length];

    return (
        <svg className="fae-moss" viewBox={`0 0 ${WIDTH} 60`} preserveAspectRatio="xMinYMin slice" aria-hidden="true">
            <g filter="url(#fae-moss-fuzz)">
                {circles.map((c: MossCircle, i: number) => (
                    <circle key={i} cx={c.cx.toFixed(1)} cy={c.cy.toFixed(1)} r={c.r.toFixed(1)} fill={c.fill} />
                ))}
            </g>
        </svg>
    );
}

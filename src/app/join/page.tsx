'use client';
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faTwitch, faDiscord } from "@fortawesome/free-brands-svg-icons";
import Link from "next/link";

type RulesItem = {
    bold: string;
    content: string;
}

type FAQItem = {
    question: string;
    answer: string;
}

type JoinSection = {
    id: string;
    title: string;
    body: string | RulesItem[];
};

const DISCORD_INVITE: string = 'https://discord.gg/5MyTgHUSjy';

// ONLY DO ONE LINK FOR NOW
// can rewrite for multiple links later.
// const FormatLinks = (input: string) => {
//     const allLinks = input.match(/\[.+\]\(.+\)/g);
//     if (!allLinks?.length) return input;

//     const fullSplit = input.split(/\[.+\]\(.+\)/g);

//     for (const link of allLinks) {
//         //
//     }

//     // <Link href=""></Link>
//     return (
//         <>
             
//         </>
//     )
// }

/**
 *  good god do not leave it like this, please.
 * @param input string
 * @returns 
 */
const formatOneLink = (input: string) => {
    const link = input.match(/\[.+\]\(.+\)/g);
    if (!link?.length) return input;
    
    const display = link[0].match(/\[.+\]/g)?.[0];
    const href = link[0].match(/\(.+\)/g)?.[0];
    if (!href || !display) return input;

    return (
        <>
            <Link href={href.replace(/\(|\)/g, '')}>{display.replace(/\[|\]/g, '')}</Link>
            {input.replace(link[0], '')}
        </>
    )
}

// Placeholder text: replace each body with your own words.
const sections: JoinSection[] = [
    { id: 'rules', title: 'Rules',
        body: [
            {
                bold: '18+ only',
                content: 'Everyone here is an adult, and it\'s easier to relax when that\'s a given.'
            },
            {
                bold: '[Discord\'s Community Guidelines](https://discord.com/guidelines) apply,',
                content: 'across all of Discord. They cover the serious things, so there\'s no need to repeat them here.'
            },
            {
                bold: 'Keep images and clips safe for work.',
                content: 'There\'s no age-restricted channel here, so there\'s nowhere for anything sexual or graphic to live, and that includes in-game footage.'
            },
            {
                bold: 'Spoilers are a shared job.',
                content: 'In text chat, use tags. In voice, ask before you get into something, or say you\'re not caught up. Nothing is too old to be worth a quick check, so just ask the people active in the conversation.'
            }
        ]
    },
    { id: 'mods', title: 'Who runs it', body: `GoG Community looks after itself. People are allowed to be imperfect, to disagree, and to have a bad day. We don't hover, and most of the time we don't need to. But if someone makes you uncomfortable, or something just doesn't feel right, please reach out. You're never bothering anyone. Message gog_community in the Discord.` },
    { id: 'subdomains', title: 'Subdomains', body: `Subdomains are offered to some streamers in the community. There's nothing to apply for.` },
    // { id: 'faq', title: 'FAQ',
    //     body: [
    //         // {
    //         //     question: 'Do I have to stream?',
    //         //     answer: 'Nope. '
    //         // }
    //     ]
    // },
];

export default function Join() {

    return (
        <>
            <div className="main-container index-main-container flex fixed w-full top-0 left-0 grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20">
                <main className="flex flex-col gap-[16px] row-start-2 items-center sm:items-start w-[80%]! max-w-[1200px]">
                    <h1>Join GoG Community</h1>
                    <p>GoG Community, or "gogcomm" (pronounced: gawg-com).</p>
                    <p>
                        GoG Community is a relaxed corner of the internet where the people matter more than the games. 
                        Gaming is just the vehicle for our hangouts. Some nights we play the same game together, some nights 
                        we each play our own and keep each other company&mdash;both are completely normal here. This community 
                        is still fairly new, still growing, and we're glad you found us.
                        <br/><br/>
                        Everyone's welcome. Come as you are, play what you like, and hang out at your own pace. 
                        There are a few simple rules, and you'll find them in the server. If you stream, 
                        let us know when you join, so we can help boost you and your community.
                    </p>

                    <a href={DISCORD_INVITE} target="_blank" rel="noopener noreferrer" className="login-link">
                        <FontAwesomeIcon icon={faDiscord} height={26} width={26} />Join the Discord
                    </a>

                    {sections.map((section: JoinSection) => (
                        <div key={section.id} className="flex flex-col gap-1 mt-4">
                            <h2 className="mb-2">{section.title}</h2>
                            {typeof(section.body) === 'string' ? 
                                <p>{section.body}</p>
                            :
                                <ul className="rules-list">
                                    {section.body.map(x => 
                                        <li key={x.bold}><b>{formatOneLink(x.bold)}</b> {x.content}</li>
                                    )}
                                </ul>
                            }
                        </div>
                    ))}
                </main>
            </div>
        </>
    );
}

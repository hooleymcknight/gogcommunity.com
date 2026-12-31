'use client';
import Link from "next/link";
import TwitchPlayer from "../components/twitch/twitchPlayer";
import "./indi.css";
import Image from "next/image";
import pfp from './_assets/indi-pfp.png';
import { useState } from "react";

export default function IndigoContinuum72() {
    const [twitchLive, setTwitchLive] = useState<boolean>(false);

    return (
        <>
            <div className="main-container index-main-container flex fixed w-full top-0 left-0 grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20">
                <main className="flex flex-col gap-[32px] row-start-2 items-center sm:items-start">

                    <div className="grid">
                        <h1>IndigoContinuum72</h1>
                        <div className="bio">
                            Hi, I'm Indi! (she/her) and you can follow my variety channel for cooking, gaming, coworking, and more! I started my life over in 2026 by moving from Texas (boo) to Europe for new adventures as my new self. I am a safe space and a loyal friend if your not a garbage person.
                        </div>
                        <div className="socials">
                            <Link href="https://bsky.app/profile/indigocontinuum.bsky.social">bsky</Link>
                            <Link href="https://open.spotify.com/user/indigocontinuum?si=01997e426a314b37">Spotify</Link>
                            <Link href="http://discord.gg/QHuDhmJSpa">Discord Server</Link>
                        </div>
                        <div className="img">
                            <Image src={pfp} alt="profile picture. this is a profile picture." />
                        </div>
                        <div className="twitch-container">
                            <div id="twitch-offline">
                                <h2 className="text-[color:var(--faded-white)] mt-4">Offline right now</h2>
                            </div>
                            <TwitchPlayer channelName="indigocontinuum72" reportLive={(status) => {setTwitchLive(status)}} />
                        </div>
                    </div>
                </main>
            </div>
        </>
    );
}

'use client';
import Link from "next/link";
import './styles/index.css';
import { useState, useEffect } from "react";
import Orbits from "@/app/components/orbits";
import Image from "next/image";
// import { useSession } from "./SessionProvider";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faChevronRight } from "@fortawesome/free-solid-svg-icons";

export default function Home() {
    // const session = useSession();
    // const displayName = session?.sessionData?.user?.username;
    const displayName = 'hollyngrade';

    const skipIntro = () => {
        console.log('skipIntro')
        const mainMenu = document.querySelector('.main-container');
        mainMenu?.classList.remove('menu-hidden');

        const videoContainer = document.querySelector('.background-video');
        const video = videoContainer?.querySelector('video');
        if (!video || video === null || typeof(video) === 'undefined') return;
        video.pause();
        video.style.opacity = '0';

    }

    useEffect(() => {
        const mainMenu = document.querySelector('.main-container');
        if (sessionStorage.getItem('intro-animation-shown') == 'true') {
            mainMenu?.classList.remove('menu-hidden');
        }
        else {
            sessionStorage.setItem('intro-animation-shown', 'true');
            const videoContainer = document.querySelector('.background-video');

            videoContainer?.classList.remove('video-hidden');
            const video = videoContainer?.querySelector('video');
            if (!video || video === null || typeof(video) === 'undefined') return;
            video.pause();
            video.play();
            setTimeout(() => {
                mainMenu?.classList.remove('menu-hidden');
                video.style.opacity = '0';
                const btn = videoContainer?.querySelector('button');
                if (!btn || btn === null || typeof(btn) === 'undefined') return;
                btn.style.display = 'none';
            }, 6000);
        }
    }, []);

    return (
        <>
            <div className="background-video video-hidden">
                <video width="1920" height="1080" muted playsInline>
                    <source src="/gogcomm-tech-element_desktop.mp4" type="video/mp4" />
                    Your browser does not support the video tag.
                </video>
                <button id="skip-intro" onClick={skipIntro}>Skip <FontAwesomeIcon icon={faChevronRight} /></button>
            </div>
            <div className="main-container index-main-container flex fixed w-full top-0 left-0 grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20 menu-hidden">
                <main className="flex flex-col gap-[32px] row-start-2 items-center sm:items-start">

                    <div className="fireteam">
                        <Link href="/portal" className="login-link fireteam-tag">
                            <Image src="/fireteam/triangle.png" alt="triangle icon" width={40} height={40} />
                            {displayName ? displayName : 'Xx_Log-In-Here_xX'}
                        </Link>
                        { displayName ? '' : 
                            <Link href="/register" className="login-link fireteam-tag">
                                <Image src="/fireteam/plus.png" alt="plus icon" width={40} height={40} />
                                REGISTER
                            </Link>
                        }
                    </div>

                    <Orbits />
                </main>
            </div>
        </>
    );
}

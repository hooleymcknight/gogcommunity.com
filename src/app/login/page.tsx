'use client';
import { authClient } from "@/lib/auth-client";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faTwitch, faDiscord } from "@fortawesome/free-brands-svg-icons";

import '@/app/styles/fireteam.css';
import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function Login() {
    const data = authClient.useSession().data;
    const user = data?.user;
    const displayName = user?.name || null;
    const router = useRouter();

    const fireLogin = (provider: 'discord' | 'twitch') => {
        authClient.signIn.social({
            provider: provider,
            callbackURL: '/portal',
        });
    }

    useEffect(() => {
        if (user) {
            router.replace('/portal');
        }
    }, [user, router]);

    return (
        <>
            <div className="login-page main-container index-main-container flex fixed w-full top-0 left-0 grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20">
                <main className="flex flex-col gap-[32px] row-start-2 items-center">
                    <button onClick={() => fireLogin('discord')}
                        className={"login-link flex flex-row gap-2 items-center justify-center "
                        + ""}
                    >
                        <FontAwesomeIcon icon={faDiscord} height={26} width={26} />
                        Login with Discord
                    </button>

                    <button onClick={() => fireLogin('twitch')}
                        className={"login-link flex flex-row gap-2 items-center justify-center "
                        + ""}
                    >
                        <FontAwesomeIcon icon={faTwitch} />
                        Login with Twitch
                    </button>
                </main>
            </div>
        </>
    );
}

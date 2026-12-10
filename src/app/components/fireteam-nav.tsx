'use client';
import Link from "next/link";
import '@/app/styles/fireteam.css';
import { useState, useEffect } from "react";
import Image from "next/image";
import { authClient } from "@/lib/auth-client";
import { redirect, usePathname } from "next/navigation";

const UNIQUE_PAGES: string[] = ["/faefolk11"];

export default function Fireteam() {
    const data = authClient.useSession().data;
    const user = data?.user;
    const displayName = user?.name || null;

    const pathname: string = usePathname();

    const signOutAndRedirect = () => {
        authClient.signOut();
        redirect('/login');
    }

    return (
        <div className={"fireteam" + (!UNIQUE_PAGES.includes(pathname) ? ' include-fireteam' : '')}>
            { !user ?
                <Link href="/portal" className="login-link fireteam-tag">
                    {/* <Image src="/fireteam/triangle.png" alt="triangle icon" width={40} height={40} /> */}
                    <Image src="/fireteam/plus.png" alt="plus icon" width={40} height={40} />
                    Xx_Log-In-Here_xX
                </Link>
            :
                <button onClick={signOutAndRedirect} className="login-link fireteam-tag">
                    {/* <Image src="/fireteam/plus.png" alt="plus icon" width={40} height={40} style={{ transform: 'rotate(45deg)' }} /> */}
                    <Image src="/fireteam/triangle.png" alt="triangle icon" width={40} height={40} />
                    <div className="flex flex-col justify-start items-start w-full">
                        {displayName || 'beloved user'}
                        <span className="text-sm block">SIGN OUT</span>
                    </div>
                </button>
            }
        </div>
    );
}

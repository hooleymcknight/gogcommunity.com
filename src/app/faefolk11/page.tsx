'use client';
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faTwitch, faDiscord } from "@fortawesome/free-brands-svg-icons";
import Link from "next/link";
import FaeSky from "../components/fae-sky";


export default function Join() {

    return (
        <>
            <div className="main-container index-main-container flex fixed w-full top-0 left-0 grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20">
                <main className="flex flex-col gap-[32px] row-start-2 items-center sm:items-start overflow-y-auto max-h-[80vh]">
                    <h1 className="fae-title-pill">Happy birthday, Faye!</h1>
                    <FaeSky />
                </main>
            </div>
        </>
    );
}

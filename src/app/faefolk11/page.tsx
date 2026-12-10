'use client';
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faTwitch, faDiscord } from "@fortawesome/free-brands-svg-icons";
import Link from "next/link";
import FaeSky from "../components/fae-sky";
import FaeNotes from "../components/fae-notes";
import FaeTitle from "../components/fae-title";


export default function Join() {

    return (
        <>
            <div className="main-container index-main-container flex fixed w-full top-0 left-0 items-center justify-items-center min-h-screen px-8 py-0 gap-16 sm:px-20">
                <main className="flex flex-col gap-[16px] row-start-2 items-center w-full overflow-y-auto max-h-[100vh] overflow-y-scroll">
                    <FaeTitle />
                    <FaeSky />
                    <FaeNotes />
                </main>
            </div>
        </>
    );
}

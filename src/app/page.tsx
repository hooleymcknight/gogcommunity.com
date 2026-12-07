'use client';
import './styles/index.css';
import Orbits from "@/app/components/orbits";

export default function Home() {

    return (
        <>
            <div className="main-container index-main-container flex fixed w-full top-0 left-0 grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20">
                <main className="flex flex-col gap-[32px] row-start-2 items-center sm:items-start">
                    <Orbits />
                </main>
            </div>
        </>
    );
}

import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import { redirect } from "next/navigation";

export default async function Subathon() {
    const sessionHeaders = await headers();
    const data = await auth.api.getSession({ headers: sessionHeaders });
    const displayName = data?.user.name || null;

    if (!data?.user) {
        redirect('/login');
    }

    return (
        <>
            <div className="main-container index-main-container flex fixed w-full top-0 left-0 grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20">
                <main className="flex flex-col gap-[32px] row-start-2 items-center sm:items-start">
                    <h1>Heyo {displayName}</h1>
                </main>
            </div>
        </>
    );
}

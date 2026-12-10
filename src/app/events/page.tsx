'use client';
import Link from "next/link";

type EventItem = {
    id: string;
    title: string;
    date: string;
    note: string;
    url?: string;
};

const events: EventItem[] = [
    {
        id: 'faye-birthday',
        title: "Faye's Birthday",
        date: 'Wednesday, December 9',
        note: "",
        url: "/faefolk11"
    },
];

export default function Events() {

    return (
        <>
            <div className="main-container index-main-container flex fixed w-full top-0 left-0 items-start! mt-20! justify-center min-h-screen p-8 pb-20 gap-16 sm:p-20">
                <main className="flex flex-col gap-[32px] row-start-2 items-center sm:items-start w-[80%]!">
                    <h1>Events</h1>
                    {events.map((event: EventItem) => (
                        <div key={event.id} className="flex flex-col gap-1">
                            {event.url ? 
                                <Link href={event.url} className="hover:underline">
                                    <h2>{event.title}</h2>
                                </Link>
                            : 
                                <h2>{event.title}</h2>
                            }
                            <span>{event.date}</span>
                            <span>{event.note}</span>
                        </div>
                    ))}
                </main>
            </div>
        </>
    );
}

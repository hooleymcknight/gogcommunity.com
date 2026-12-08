'use client';

type EventItem = {
    id: string;
    title: string;
    date: string;
    note: string;
};

const events: EventItem[] = [
    {
        id: 'faye-birthday',
        title: "Faye's Birthday",
        date: 'Wednesday, December 9',
        note: "Happy Birthday, Faye. You show up. You listen, and you make space for people's feelings. Everyone gets the same welcome from you, and for the people who've never had a space like that before, it means the world. The community is better with you in it, and you are appreciated.",
    },
];

export default function Events() {

    return (
        <>
            <div className="main-container index-main-container flex fixed w-full top-0 left-0 grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20">
                <main className="flex flex-col gap-[32px] row-start-2 items-center sm:items-start">
                    <h1>Events</h1>
                    {events.map((event: EventItem) => (
                        <div key={event.id} className="flex flex-col gap-1">
                            <h2>{event.title}</h2>
                            <span>{event.date}</span>
                            <span>{event.note}</span>
                        </div>
                    ))}
                </main>
            </div>
        </>
    );
}

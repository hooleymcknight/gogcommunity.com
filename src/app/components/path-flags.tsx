'use client';
import { useEffect } from "react";
import { usePathname } from "next/navigation";

// Pages (path without the leading slash) that get the .unique-styling class on <html>.
const UNIQUE_PAGES: string[] = ["faefolk11", "indigocontinuum72"];

// Renders nothing. Keeps <html data-path> and .unique-styling in sync with the current page.
export default function PathFlags(): null {
    const pathname: string = usePathname();

    useEffect((): void => {
        const page: string = pathname.replace(/^\//, "");
        const html: HTMLElement = document.documentElement;
        html.dataset.path = page;
        html.classList.toggle("unique-styling", UNIQUE_PAGES.includes(page));
    }, [pathname]);

    return null;
}

'use client';
import Image from "next/image";
import Link from "next/link";
import '../styles/orbits.css';
import { MouseEvent, CSSProperties } from "react";

type RotateStyle = CSSProperties & {
    "--rotation"?: string;
}
type FullOrbitStyle = CSSProperties & {
    "--full-orbit"?: string;
}

const nodeArrangement: Record<string, number[]> = {
    "1": [15, 208, 108, 320],
    "2": [105, 28, 18, 172],
    "3": [69, 280, 145, 76]
}

const swapActiveElements = (prevEl: HTMLElement|null, newEl: HTMLElement|null) => {
    if (prevEl) prevEl.classList.remove('active');
    if (newEl) newEl.classList.add('active');
}

const arrangeOtherNodes = (activeNode: number | string) => {
    let arrangement = nodeArrangement[`${activeNode}`];

    Array.from(document.querySelectorAll('.orbit-container .mini-node')).forEach((miniNode, index) => {
        if (!(miniNode instanceof HTMLElement)) return;
        miniNode.style = `--rotation: ${arrangement[index]}deg`;
    });
}

export default function Orbits() {
    const handleNodeHover = (e: MouseEvent) => {
        if (e.target instanceof HTMLElement) {
            if (e.target.closest('.active.node')) return;
            const mainOrbit = e.target.closest<HTMLElement>('.main-orbit');
            const newActiveNode = e.target.closest<HTMLElement>('.node');

            if (!mainOrbit || !newActiveNode) return;
            const prevActiveNode = mainOrbit.querySelector<HTMLElement>('.active');
            const prevActiveText = mainOrbit.querySelector<HTMLElement>('.orbit-menu-item.active');
            const newActiveText = mainOrbit.querySelector<HTMLElement>(`.orbit-menu-item[data-node="${newActiveNode.dataset.node}"]`);

            swapActiveElements(prevActiveNode, newActiveNode);
            swapActiveElements(prevActiveText, newActiveText);
            arrangeOtherNodes(newActiveNode.dataset.node || '');
        }
    }

    const handleNodeTextHover = (e: MouseEvent) => {
        if (e.target instanceof HTMLElement) {
            const mainOrbit = e.target.closest<HTMLElement>('.main-orbit');
            const orbitMenuItem = e.target.closest<HTMLElement>('.orbit-menu-item');
            if (!mainOrbit || !orbitMenuItem) return;
            const thisNode = orbitMenuItem.dataset.node;
            const correspondingNode = mainOrbit.querySelector<HTMLElement>(`.node[data-node="${thisNode}"]`);
            
            if (!correspondingNode) return;
            const prevActiveNode = mainOrbit.querySelector<HTMLElement>('.active');
            const prevActiveText = mainOrbit.querySelector<HTMLElement>('.orbit-menu-item.active');
            const newActiveText = mainOrbit.querySelector<HTMLElement>(`.orbit-menu-item[data-node="${correspondingNode.dataset.node}"]`);

            if (!newActiveText) return;

            swapActiveElements(prevActiveNode, correspondingNode);
            swapActiveElements(prevActiveText, newActiveText);
            arrangeOtherNodes(correspondingNode.dataset.node || '');
        }
    }

    return (
        <div className="orbit-container">
            <Image
                className="center-orbit"
                src="/logo/gog-logo-transparent.png"
                alt="GoG Community logo"
                style={{ "--full-orbit": "180px" } as FullOrbitStyle}
                width={120}
                height={38}
                priority
            />
            <div id="orbit-1" className="orbit thin-orbit"></div>

            <div id="orbit-2" className="orbit thick-orbit"></div>

            <div id="orbit-3" className="orbit dotted-orbit">
                <div className="mini-node" style={{ "--rotation": "15deg" } as RotateStyle}></div>
            </div>

            <div id="orbit-4" className="orbit thin-orbit">
                <div className="mini-node" style={{ "--rotation": "208deg" } as RotateStyle}></div>
            </div>

            {/* MAIN ORBIT!! */}
            <div id="orbit-main" className="orbit main-orbit">
                <Link href="/events" className="node active" style={{ transform: "rotate(30deg)", }} data-node="1" onMouseEnter={(e) => {handleNodeHover(e)}}></Link>
                <Link href="/contact" className="node" style={{ transform: "rotate(150deg)", }} data-node="2" onMouseEnter={(e) => {handleNodeHover(e)}}></Link>
                <Link href="/about" className="node" style={{ transform: "rotate(270deg)", }} data-node="3" onMouseEnter={(e) => {handleNodeHover(e)}}></Link>

                <Link href="/events" className="orbit-menu-item active left-item" data-node="1" onMouseEnter={(e) => {handleNodeTextHover(e)}}>Events</Link>
                <Link href="/contact" className="orbit-menu-item right-item" data-node="2" onMouseEnter={(e) => {handleNodeTextHover(e)}}>Join</Link>
                <Link href="/about" className="orbit-menu-item bottom-item" data-node="3" onMouseEnter={(e) => {handleNodeTextHover(e)}}>Sites</Link>
            </div>

            <div id="orbit-5" className="orbit dotted-orbit"></div>

            <div id="orbit-6" className="orbit thin-orbit">
                <div className="mini-node" style={{ "--rotation": "108deg" } as RotateStyle}></div>
                <div className="mini-node" style={{ "--rotation": "320deg" } as RotateStyle}></div>
            </div>

            <div id="orbit-7" className="orbit dotted-orbit"></div>
        </div>
    );
}
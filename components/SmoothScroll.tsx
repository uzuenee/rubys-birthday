"use client";

import { ReactLenis } from "@studio-freight/react-lenis";
import { useEffect } from "react";

export default function SmoothScroll({
    children,
}: {
    children: React.ReactNode;
}) {

    useEffect(() => {
        // Prevent browser scroll restoration to avoid jumping
        if ('scrollRestoration' in history) {
            history.scrollRestoration = 'manual';
        }
        window.scrollTo(0, 0);
    }, []);

    return (
        <ReactLenis
            root
            options={{
                orientation: "vertical",
                gestureOrientation: "vertical",
                smoothWheel: true,
                wheelMultiplier: 1,
                touchMultiplier: 2,
                autoResize: true,
            }}
        >
            <>{children}</>
        </ReactLenis>
    );
}

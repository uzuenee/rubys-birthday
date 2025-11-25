"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

interface SeedProps {
    delay: number;
    duration: number;
    x: number;
    y: number;
    scale: number;
    targetX: number;
}

export default function DandelionSeeds({ count = 15 }: { count?: number }) {
    const [seeds, setSeeds] = useState<SeedProps[]>([]);

    useEffect(() => {
        const newSeeds = Array.from({ length: count }).map(() => ({
            delay: Math.random() * 5,
            duration: 10 + Math.random() * 10,
            x: Math.random() * 100, // vw
            y: Math.random() * 100, // vh
            scale: 0.5 + Math.random() * 0.5,
            targetX: (Math.random() * 20 - 10),
        }));
        setSeeds(newSeeds);
    }, [count]);

    return (
        <div className="absolute inset-0 pointer-events-none overflow-hidden z-10">
            {seeds.map((seed, i) => (
                <motion.div
                    key={i}
                    initial={{
                        x: `${seed.x}vw`,
                        y: "110vh",
                        opacity: 0,
                        rotate: 0
                    }}
                    animate={{
                        y: "-10vh",
                        x: `${seed.x + seed.targetX}vw`,
                        opacity: [0, 1, 1, 0],
                        rotate: 360
                    }}
                    transition={{
                        duration: seed.duration,
                        delay: seed.delay,
                        repeat: Infinity,
                        ease: "linear"
                    }}
                    className="absolute"
                    style={{ scale: seed.scale }}
                >
                    {/* Simple SVG Seed */}
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" className="text-white/40">
                        <line x1="12" y1="12" x2="12" y2="24" />
                        <path d="M12 12 L6 6" />
                        <path d="M12 12 L18 6" />
                        <path d="M12 12 L4 10" />
                        <path d="M12 12 L20 10" />
                        <path d="M12 12 L8 2" />
                        <path d="M12 12 L16 2" />
                    </svg>
                </motion.div>
            ))}
        </div>
    );
}

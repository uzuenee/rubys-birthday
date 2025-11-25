"use client";

import { motion, useAnimation } from "framer-motion";
import { useState } from "react";
import DandelionSeeds from "./DandelionSeeds";

export default function Finale() {
    const [hasBlown, setHasBlown] = useState(false);
    const controls = useAnimation();

    const handleBlow = async () => {
        if (hasBlown) return;
        setHasBlown(true);
        await controls.start("scatter");
    };

    return (
        <section className="h-screen w-screen flex flex-col items-center justify-center shrink-0 snap-center relative overflow-hidden">
            <div
                className="relative cursor-pointer group"
                onClick={handleBlow}
            >
                {/* Dandelion Head */}
                <motion.div
                    animate={hasBlown ? { scale: 0, opacity: 0 } : { scale: 1, opacity: 1 }}
                    transition={{ duration: 1 }}
                    className="w-32 h-32 md:w-48 md:h-48 relative z-20"
                >
                    <div className="absolute inset-0 bg-white/20 rounded-full blur-xl animate-pulse" />
                    <svg viewBox="0 0 100 100" className="w-full h-full text-[#f0e6d3]">
                        {/* Stem */}
                        <path d="M50 50 L50 100" stroke="currentColor" strokeWidth="2" />
                        {/* Center */}
                        <circle cx="50" cy="50" r="5" fill="currentColor" />
                        {/* Seeds on head */}
                        {[...Array(24)].map((_, i) => (
                            <line
                                key={i}
                                x1="50" y1="50"
                                x2={50 + Math.cos(i * 15 * Math.PI / 180) * 40}
                                y2={50 + Math.sin(i * 15 * Math.PI / 180) * 40}
                                stroke="currentColor"
                                strokeWidth="1"
                            />
                        ))}
                    </svg>
                </motion.div>

                {/* Scattered Seeds Animation */}
                {hasBlown && (
                    <div className="absolute inset-0 z-10">
                        {[...Array(30)].map((_, i) => (
                            <motion.div
                                key={i}
                                initial={{ x: 0, y: 0, opacity: 1, scale: 1 }}
                                animate={{
                                    x: (Math.random() - 0.5) * 1000,
                                    y: -500 - Math.random() * 500,
                                    opacity: 0,
                                    rotate: Math.random() * 720
                                }}
                                transition={{
                                    duration: 2 + Math.random() * 2,
                                    ease: "easeOut"
                                }}
                                className="absolute top-1/2 left-1/2 w-4 h-4 text-white"
                            >
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                                    <path d="M12 12 L6 6 M12 12 L18 6 M12 12 L12 20" />
                                </svg>
                            </motion.div>
                        ))}
                    </div>
                )}

                {/* Hint Text */}
                <motion.p
                    animate={{ opacity: hasBlown ? 0 : 1 }}
                    className="absolute -bottom-12 left-1/2 -translate-x-1/2 text-[#f0e6d3]/60 font-inter text-sm whitespace-nowrap"
                >
                    Tap to make a wish
                </motion.p>
            </div>

            {/* Final Message */}
            <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: hasBlown ? 1 : 0, scale: hasBlown ? 1 : 0.8 }}
                transition={{ delay: 1, duration: 1 }}
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center z-0"
            >
                <h2 className="font-cormorant text-6xl md:text-8xl text-[#f0e6d3] mb-4">
                    Make a wish. 🌙
                </h2>
            </motion.div>

            {/* Optional Audio Player Placeholder */}
            <div className="absolute bottom-8 left-1/2 -translate-x-1/2 opacity-50 hover:opacity-100 transition-opacity">
                <div className="flex items-center gap-2 text-xs font-inter text-[#b8a9c9]">
                    <span>♫</span>
                    <span>Dandelion - Ruth B</span>
                </div>
            </div>
        </section>
    );
}

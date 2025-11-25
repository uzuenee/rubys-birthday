"use client";

import { motion, useAnimation } from "framer-motion";
import { useState, useEffect } from "react";

export default function DandelionWish() {
    const [blown, setBlown] = useState(false);

    return (
        <section className="h-screen w-full bg-[#0a0a1a] relative overflow-hidden flex flex-col items-center justify-center">
            <div className="absolute inset-0 bg-gradient-to-b from-black to-[#1a1a2e]" />

            <div className="z-10 text-center mb-8">
                <h2 className="text-3xl font-quicksand text-rose-200 mb-2">Make a wish 🌙</h2>
                <p className="text-white/60 text-sm">(I already made mine)</p>
            </div>

            <div
                className="relative w-64 h-64 cursor-pointer z-10"
                onClick={() => setBlown(true)}
            >
                {/* Stem */}
                <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1 h-64 bg-green-800/50" />

                {/* Center */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 bg-white/20 rounded-full blur-sm" />

                {/* Seeds */}
                {[...Array(40)].map((_, i) => (
                    <Seed key={i} index={i} blown={blown} />
                ))}
            </div>

            {blown && (
                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 2 }}
                    className="absolute bottom-20 text-white/80 font-quicksand text-xl z-10"
                >
                    It was you. It&apos;s always you.
                </motion.p>
            )}
        </section>
    );
}

function Seed({ index, blown }: { index: number; blown: boolean }) {
    const controls = useAnimation();
    const angle = (index / 40) * 360;
    const radius = 60;
    const x = Math.cos((angle * Math.PI) / 180) * radius;
    const y = Math.sin((angle * Math.PI) / 180) * radius;

    useEffect(() => {
        if (blown) {
            controls.start({
                x: x + (Math.random() * 1000 - 500),
                y: y - (Math.random() * 1000 + 100),
                opacity: 0,
                rotate: Math.random() * 720,
                scale: 0,
                transition: { duration: 4 + Math.random() * 2, ease: "easeOut" }
            });
        }
    }, [blown, controls, x, y]);

    return (
        <motion.div
            initial={{ x, y, opacity: 1, scale: 1 }}
            animate={controls}
            className="absolute top-1/2 left-1/2 w-1 h-12 origin-bottom bg-white/80"
            style={{ rotate: angle }}
        >
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-2 h-2 bg-white rounded-full blur-[1px]" />
            {blown && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 text-[8px] text-white whitespace-nowrap opacity-50">
                    you
                </div>
            )}
        </motion.div>
    );
}

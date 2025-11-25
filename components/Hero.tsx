"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import Moon from "./Moon";
import DandelionSeeds from "./DandelionSeeds";

export default function Hero() {
    const ref = useRef(null);
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ["start start", "end start"],
    });

    const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
    const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

    return (
        <section ref={ref} className="relative h-screen w-screen flex items-center justify-center overflow-hidden shrink-0 snap-center">
            {/* Background Gradient */}
            <div className="absolute inset-0 bg-gradient-to-b from-[#050510] to-[#0a0a1a]" />

            {/* Parallax Stars */}
            <div className="absolute inset-0 opacity-50">
                {[...Array(50)].map((_, i) => (
                    <div
                        key={i}
                        className="absolute bg-white rounded-full animate-pulse"
                        style={{
                            top: `${Math.random() * 100}%`,
                            left: `${Math.random() * 100}%`,
                            width: `${Math.random() * 3}px`,
                            height: `${Math.random() * 3}px`,
                            animationDelay: `${Math.random() * 5}s`,
                            animationDuration: `${3 + Math.random() * 5}s`,
                        }}
                    />
                ))}
            </div>

            {/* Moon & Seeds */}
            <div className="absolute top-10 right-10 md:top-20 md:right-32 z-10">
                <Moon />
            </div>
            <DandelionSeeds count={20} />

            {/* Main Content */}
            <motion.div
                style={{ y, opacity }}
                className="relative z-20 text-center px-4"
            >
                <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1.5, delay: 0.5 }}
                    className="font-cormorant text-5xl md:text-8xl font-light text-[#f0e6d3] mb-4 tracking-wide"
                >
                    Happy 21st Birthday, Ruby
                </motion.h1>

                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 1, delay: 2 }}
                    className="absolute bottom-[-20vh] left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
                >
                    <span className="text-sm font-inter tracking-widest text-[#b8a9c9] uppercase">Begin the Journey</span>
                    <motion.div
                        animate={{ x: [0, 10, 0] }}
                        transition={{ duration: 2, repeat: Infinity }}
                    >
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="rotate-0 md:rotate-0">
                            <path d="M5 12h14" />
                            <path d="M12 5l7 7-7 7" />
                        </svg>
                    </motion.div>
                </motion.div>
            </motion.div>
        </section>
    );
}

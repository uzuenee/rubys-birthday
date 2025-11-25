"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import confetti from "canvas-confetti";

export default function Opening() {
    const [showButton, setShowButton] = useState(false);

    useEffect(() => {
        // Initial heart rain
        const duration = 3000;
        const end = Date.now() + duration;

        const frame = () => {
            confetti({
                particleCount: 2,
                angle: 60,
                spread: 55,
                origin: { x: 0 },
                colors: ['#FFC0CB', '#FFB6C1', '#D97193'],

            });
            confetti({
                particleCount: 2,
                angle: 120,
                spread: 55,
                origin: { x: 1 },
                colors: ['#FFC0CB', '#FFB6C1', '#D97193'],

            });

            if (Date.now() < end) {
                requestAnimationFrame(frame);
            }
        };

        frame();
    }, []);

    const handleStart = () => {
        confetti({
            particleCount: 100,
            spread: 70,
            origin: { y: 0.6 },
            colors: ['#FFC0CB', '#D97193', '#FFD700'],

        });

        // Scroll to next section
        // window.scrollTo({ top: window.innerHeight, behavior: 'smooth' });
    };

    return (
        <section className="h-screen w-full flex flex-col items-center justify-center relative overflow-hidden bg-gradient-to-b from-rose-100 to-rose-200">
            <motion.div
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1 }}
                className="text-center z-10"
            >
                <motion.h1
                    className="text-8xl md:text-9xl font-quicksand font-bold text-deepPink mb-8"
                    animate={{ scale: [1, 1.1, 1] }}
                    transition={{ repeat: Infinity, duration: 2 }}
                >
                    RUBY!
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1, duration: 1 }}
                    className="text-2xl md:text-4xl text-rose-500 font-bold mb-4"
                >
                    You&apos;re about to be attacked with affection
                </motion.p>

                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 2, duration: 1 }}
                    onAnimationComplete={() => setShowButton(true)}
                    className="text-xl text-rose-400 mb-12"
                >
                    Try to survive 💕
                </motion.p>

                {showButton && (
                    <motion.button
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        onClick={handleStart}
                        className="px-8 py-4 bg-deepPink text-white rounded-full text-xl font-bold shadow-lg hover:shadow-xl transition-all"
                    >
                        I&apos;m Ready! 💖
                    </motion.button>
                )}
            </motion.div>
        </section>
    );
}

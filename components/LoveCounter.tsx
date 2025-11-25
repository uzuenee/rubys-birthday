"use client";

import { motion, useSpring, useTransform } from "framer-motion";
import { useEffect, useState } from "react";

export default function LoveCounter() {
    const [showError, setShowError] = useState(false);
    const [showInfinity, setShowInfinity] = useState(false);

    const count = useSpring(0, { duration: 3000, bounce: 0 });
    const rounded = useTransform(count, (latest) => Math.round(latest));

    return (
        <section className="h-screen w-full bg-white flex flex-col items-center justify-center relative">
            <h2 className="text-3xl font-quicksand font-bold text-rose-400 mb-12">Reasons I love you:</h2>

            <motion.div
                onViewportEnter={() => {
                    count.set(1000);
                    setTimeout(() => setShowError(true), 3000);
                    setTimeout(() => setShowInfinity(true), 4500);
                }}
                className="text-center"
            >
                {!showError && !showInfinity && (
                    <motion.span className="text-9xl font-bold text-deepPink font-mono">
                        {rounded}
                    </motion.span>
                )}

                {showError && !showInfinity && (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="text-red-500 font-mono text-2xl md:text-4xl font-bold bg-red-100 p-4 rounded-lg border-2 border-red-300"
                    >
                        ERROR: Too many to count
                    </motion.div>
                )}

                {showInfinity && (
                    <motion.div
                        initial={{ opacity: 0, scale: 0 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ type: "spring" }}
                        className="text-[15rem] leading-none text-deepPink font-bold"
                    >
                        ∞
                    </motion.div>
                )}
            </motion.div>
        </section>
    );
}

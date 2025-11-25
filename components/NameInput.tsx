"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import confetti from "canvas-confetti";

export default function NameInput() {
    const [name, setName] = useState("");

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const val = e.target.value.toUpperCase();
        setName(val);

        if (val.endsWith("R")) {
            confetti({ colors: ['#FF0000'], particleCount: 20, spread: 40 });
        }
        if (val.endsWith("U")) {
            confetti({ colors: ['#0000FF'], particleCount: 20, spread: 40 });
        }
        if (val.endsWith("B")) {
            confetti({ colors: ['#00FF00'], particleCount: 20, spread: 40 });
        }
        if (val === "RUBY" || val === "RIHAB") {
            confetti({
                particleCount: 300,
                spread: 180,
                colors: ['#FFC0CB', '#FFD700', '#D97193']
            });
        }
    };

    return (
        <section className="h-screen w-full bg-white flex flex-col items-center justify-center">
            <h2 className="text-3xl font-quicksand font-bold text-gray-800 mb-8">Who is the prettiest girl?</h2>

            <input
                type="text"
                value={name}
                onChange={handleChange}
                placeholder="Type your name..."
                className="text-4xl md:text-6xl font-bold text-center border-b-4 border-rose-300 focus:border-deepPink outline-none p-4 w-[90vw] max-w-2xl uppercase tracking-widest text-deepPink placeholder:text-rose-200"
                maxLength={10}
            />

            {(name === "RUBY" || name === "RIHAB") && (
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-12 text-center space-y-4"
                >
                    <p className="text-2xl text-rose-500 font-bold">YES! IT&apos;S YOU!</p>
                    <p className="text-xl text-gray-500">The prettiest of them all ✨</p>
                </motion.div>
            )}
        </section>
    );
}

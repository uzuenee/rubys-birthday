"use client";

import { motion } from "framer-motion";
import { useState } from "react";

const compliments = [
    "Your smile could end wars",
    "You're cuter than you think",
    "I love how you scrunch your nose",
    "You make dentistry look romantic",
    "Even your phobias are cute",
    "5am hits different with you",
    "You're prettier than the moon",
    "Your laugh is my favorite sound",
    "You're smarter than you know",
    "I love your stubbornness",
    "You're the best thing ever",
    "My favorite person",
    "You're literally perfect",
    "I love your voice",
    "You're so strong",
    "I'm proud of you",
    "You're my home",
    "I love us",
    "You're beautiful",
    "I love you"
];

export default function CloudCompliments() {
    return (
        <section className="h-screen w-full relative overflow-hidden bg-sky-100">
            <div className="absolute inset-0 bg-gradient-to-b from-rose-200 to-sky-100 opacity-50" />

            <h2 className="absolute top-10 left-0 right-0 text-center text-3xl font-quicksand font-bold text-deepPink z-10">
                Pop the clouds! ☁️
            </h2>

            {compliments.map((text, i) => (
                <Cloud key={i} text={text} index={i} />
            ))}
        </section>
    );
}

function Cloud({ text, index }: { text: string; index: number }) {
    const [popped, setPopped] = useState(false);

    // Random starting position and speed
    const y = Math.random() * 80 + 10; // 10% to 90% height
    const duration = Math.random() * 40 + 30; // 30-70s duration (much slower)
    const delay = Math.random() * -20; // Start at different positions

    return (
        <motion.div
            initial={{ x: "-20vw", y: `${y}vh` }}
            animate={{ x: "120vw" }}
            transition={{
                duration: duration,
                delay: delay,
                repeat: Infinity,
                ease: "linear"
            }}
            className="absolute cursor-pointer"
            onClick={() => setPopped(true)}
        >
            <motion.div
                animate={popped ? { scale: 1.1 } : { scale: 1 }}
                className="relative group"
            >
                {!popped ? (
                    <div className="w-32 h-20 md:w-48 md:h-28">
                        {/* Simple CSS Cloud */}
                        <div className="absolute bottom-0 left-2 w-16 h-16 bg-white rounded-full" />
                        <div className="absolute bottom-0 right-2 w-16 h-16 bg-white rounded-full" />
                        <div className="absolute bottom-4 left-8 w-20 h-20 bg-white rounded-full" />
                        <div className="absolute bottom-0 left-0 right-0 h-10 bg-white rounded-full" />
                        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                            <span className="text-deepPink font-bold">Click me!</span>
                        </div>
                    </div>
                ) : (
                    <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        className="bg-white/90 backdrop-blur-sm px-6 py-3 rounded-full shadow-lg whitespace-nowrap"
                    >
                        <p className="text-deepPink font-bold text-lg">{text}</p>
                    </motion.div>
                )}
            </motion.div>
        </motion.div>
    );
}

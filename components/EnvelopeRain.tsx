"use client";

import { motion, useAnimation } from "framer-motion";
import { useEffect, useState } from "react";

const notes = [
    "For the girl who hates love words: too bad 💕",
    "You're stuck with me",
    "I think about that chess game a lot",
    "You couldn't reject me in person hehe",
    "You're my favorite notification",
    "I love you more than sleep",
    "You're worth every mile",
    "My dentist <3"
];

export default function EnvelopeRain() {
    return (
        <section className="h-screen w-full bg-rose-100 relative overflow-hidden">
            <div className="absolute top-10 w-full text-center z-10">
                <h2 className="text-3xl font-quicksand font-bold text-deepPink">You&apos;ve got mail! 💌</h2>
            </div>

            {[...Array(12)].map((_, i) => (
                <FallingEnvelope key={i} note={notes[i % notes.length]} />
            ))}
        </section>
    );
}

function FallingEnvelope({ note }: { note: string }) {
    const controls = useAnimation();
    const [isOpen, setIsOpen] = useState(false);

    useEffect(() => {
        const animate = async () => {
            const duration = 6 + Math.random() * 4; // Slower
            const startX = Math.random() * 90 + 5;

            await controls.start({
                y: ["-10vh", "110vh"],
                x: [`${startX}vw`, `${startX + (Math.random() * 20 - 10)}vw`],
                rotate: [0, Math.random() * 360],
                transition: {
                    duration,
                    ease: "linear",
                    repeat: Infinity
                }
            });
        };
        animate();
    }, [controls]);

    return (
        <>
            <motion.div
                animate={controls}
                initial={{ y: "-10vh" }}
                className="absolute text-5xl cursor-pointer z-0"
                onClick={() => setIsOpen(true)}
                whileHover={{ scale: 1.2 }} // Simplified hover using Framer Motion
            >
                ✉️
            </motion.div>

            {isOpen && (
                <div className="fixed inset-0 bg-black/20 backdrop-blur-sm z-50 flex items-center justify-center p-4" onClick={() => setIsOpen(false)}>
                    <motion.div
                        initial={{ scale: 0.5, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        className="bg-white p-8 rounded-2xl shadow-2xl max-w-sm text-center relative"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <button
                            onClick={() => setIsOpen(false)}
                            className="absolute top-2 right-4 text-gray-400 hover:text-gray-600 text-xl"
                        >
                            ×
                        </button>
                        <div className="text-4xl mb-4">💌</div>
                        <p className="font-quicksand text-xl text-deepPink font-medium leading-relaxed">
                            {note}
                        </p>
                    </motion.div>
                </div>
            )}
        </>
    );
}

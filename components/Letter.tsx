"use client";

import { motion } from "framer-motion";

const lines = [
    "I know you hate this kind of stuff.",
    "But you're turning 21, and I couldn't just... not.",
    "I'm not good at love words. You'd roll your eyes anyway. So I'll just say what's true:",
    "I've watched you be strong when things were hard. I've seen how soft you are with Suna and Aya.",
    "I've stayed up till 5am just because your voice was on the other end.",
    "I've loved you quietly for 6 years, even when we weren't talking.",
    "You tried to reject me in person and couldn't. I think about that a lot.",
    "You're as pretty as the moon, and twice as stubborn.",
    "I'm proud of you. I'm proud of us.",
    "Happy 21st, Ruby."
];

export default function Letter() {
    return (
        <section className="h-screen w-screen flex items-center justify-center shrink-0 snap-center relative overflow-hidden">
            {/* Spotlight Effect */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.03)_0%,transparent_70%)] pointer-events-none" />

            {/* Background Moon Faded */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80vh] h-[80vh] rounded-full bg-white/5 blur-[100px] opacity-20 pointer-events-none" />

            <div className="max-w-2xl px-6 relative z-10">
                <div className="glass-card p-8 md:p-16 rounded-3xl space-y-6">
                    {lines.map((line, i) => (
                        <motion.p
                            key={i}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: i * 0.3 }}
                            viewport={{ once: true, margin: "-10%" }}
                            className={`font-inter text-lg md:text-xl text-[#f0e6d3]/90 leading-relaxed ${i === lines.length - 1 ? "font-cormorant text-3xl md:text-4xl text-[#d4a574] mt-8" : ""
                                } ${line.includes("stubborn") || line.includes("reject") ? "italic text-[#b8a9c9]" : ""
                                }`}
                        >
                            {line}
                        </motion.p>
                    ))}
                </div>
            </div>
        </section>
    );
}

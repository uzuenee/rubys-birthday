"use client";

import { motion } from "framer-motion";

const cards = [
    { text: "The way you are with Suna and Aya", delay: 0 },
    { text: "How hard you've worked for dentistry", delay: 0.2 },
    { text: "How strong you've been through everything", delay: 0.4 },
    { text: "How you act like you hate love words", delay: 0.6 },
];

export default function Memories() {
    return (
        <section className="h-screen w-[150vw] flex items-center justify-center shrink-0 snap-center relative">
            <div className="flex flex-col md:flex-row items-center gap-12 md:gap-24 px-12">
                <motion.h2
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 1 }}
                    viewport={{ once: false }}
                    className="font-cormorant text-5xl md:text-7xl text-[#f0e6d3] shrink-0"
                >
                    Why you&apos;re you
                </motion.h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
                    {cards.map((card, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: card.delay }}
                            viewport={{ once: false }}
                            whileHover={{
                                y: -10,
                                boxShadow: "0 20px 40px rgba(212, 165, 116, 0.1)",
                                borderColor: "rgba(255, 255, 255, 0.2)"
                            }}
                            className="glass-card p-8 md:p-12 rounded-2xl w-[80vw] md:w-[25vw] h-[200px] flex items-center justify-center text-center cursor-default transition-colors duration-500"
                        >
                            <p className="font-inter text-xl md:text-2xl text-[#f0e6d3]/90 leading-relaxed">
                                {card.text}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}

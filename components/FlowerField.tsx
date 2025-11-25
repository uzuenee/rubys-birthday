"use client";

import { motion } from "framer-motion";
import { useState } from "react";

const flowers = [
    "How you care about suna and Aya",
    "How much you care about your family",
    "when you send vocals talking to your sisters",
    "when you try your best to help even if you can't",
    "when you pretend you're not soft but you're soft inside",
    "how much you care about us",
    "the little things about your day you send me",
    "I'm proud of you",
    "how smart you are",
    "how pretty you are",
    "your kindness",
    "ki tkoni 3yana w tiri hdra brk before we sleep and you show your real feelings",
    "your laugh",
    "the way you're trying to make it halal",
    "you look like a moon",
    "rask li khchine 3la 7jra",
    "everything about you",
    "how much you care about your style and outfit",
    "ki nd7ko 3la stupid things together",
    "when we spend hours talking at night till 5",
    "ki thdrili 3la family ta3k"
];

export default function FlowerField() {
    return (
        <section className="min-h-screen w-full bg-green-50 relative py-20 px-4">
            <div className="text-center mb-12">
                <h2 className="text-4xl font-quicksand font-bold text-rose-500">21 flowers of why I love you 🌸</h2>
                <p className="text-rose-400">Each one holds a secret</p>
            </div>

            <div className="flex flex-wrap justify-center gap-8 max-w-6xl mx-auto">
                {flowers.map((message, i) => (
                    <Flower
                        key={i}
                        message={message}
                        delay={i * 0.05}
                    />
                ))}
            </div>
        </section>
    );
}

function Flower({ message, delay }: { message: string; delay: number }) {
    const [showMessage, setShowMessage] = useState(false);

    return (
        <motion.div
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            transition={{ delay }}
            className="relative w-24 h-24 cursor-pointer"
            onMouseEnter={() => setShowMessage(true)}
            onMouseLeave={() => setShowMessage(false)}
        >
            <motion.div
                whileHover={{ scale: 1.1, rotate: 10 }}
                className="w-full h-full flex items-center justify-center"
            >
                <span className="text-6xl">🌸</span>
            </motion.div>

            {showMessage && (
                <motion.div
                    initial={{ opacity: 0, scale: 0.5, y: 10 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.5 }}
                    className="absolute -top-20 left-1/2 -translate-x-1/2 w-48 bg-white p-4 rounded-xl shadow-xl z-20 text-center pointer-events-none"
                >
                    <p className="text-sm font-medium text-rose-500">{message}</p>
                </motion.div>
            )}
        </motion.div>
    );
}

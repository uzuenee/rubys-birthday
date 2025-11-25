"use client";

import { motion } from "framer-motion";

export default function ProtectionPromise() {
    return (
        <section className="h-screen w-full bg-gradient-to-b from-rose-100 to-white relative overflow-hidden flex flex-col items-center justify-center text-center px-4">
            <div className="max-w-4xl space-y-12 z-10">
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1 }}
                    className="text-3xl md:text-5xl font-quicksand font-bold text-rose-400"
                >
                    I want you to feel safe
                </motion.p>

                <div className="space-y-8">
                    <PromiseLine text="From your phobias" icon="🎈" delay={0.5} />
                    <PromiseLine text="From hard days" icon="☁️" delay={1.5} />
                    <PromiseLine text="From everything" icon="🛡️" delay={2.5} />
                </div>

                <motion.p
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1, delay: 3.5 }}
                    className="text-4xl md:text-6xl font-quicksand font-bold text-deepPink pt-8"
                >
                    With me.
                </motion.p>
            </div>

            {/* Background Elements */}
            <motion.div
                animate={{ y: [0, -20, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute top-20 left-20 text-6xl opacity-20"
            >
                ☁️
            </motion.div>
            <motion.div
                animate={{ y: [0, -30, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                className="absolute bottom-20 right-20 text-6xl opacity-20"
            >
                ☁️
            </motion.div>
        </section>
    );
}

function PromiseLine({ text, icon, delay }: { text: string; icon: string; delay: number }) {
    return (
        <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay }}
            className="flex items-center justify-center gap-4 text-xl md:text-2xl text-gray-600"
        >
            <span>{text}</span>
            <motion.span
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                transition={{ type: "spring", delay: delay + 0.3 }}
            >
                {icon}
            </motion.span>
        </motion.div>
    );
}

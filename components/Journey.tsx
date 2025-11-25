"use client";

import { motion } from "framer-motion";

const JourneySection = ({ children, className = "" }: { children: React.ReactNode; className?: string }) => (
    <div className={`h-screen w-screen flex items-center justify-center shrink-0 snap-center px-8 relative ${className}`}>
        {children}
    </div>
);

export default function Journey() {
    return (
        <>
            {/* Subsection 1 */}
            <JourneySection>
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 1 }}
                    viewport={{ once: false, amount: 0.5 }}
                    className="max-w-2xl"
                >
                    <p className="font-inter text-2xl md:text-4xl text-[#f0e6d3] leading-relaxed drop-shadow-[0_0_15px_rgba(240,230,211,0.3)]">
                        6 years ago, I saw you for the first time.
                    </p>
                </motion.div>
            </JourneySection>

            {/* Subsection 2 */}
            <JourneySection className="relative">
                <motion.div
                    initial={{ opacity: 0, y: -30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1 }}
                    viewport={{ once: false }}
                    className="absolute top-[20%] left-[10%] md:left-[20%] max-w-xl"
                >
                    <p className="font-inter text-xl md:text-3xl text-[#f0e6d3]/90">
                        You texted first. I still think about that.
                    </p>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, delay: 0.3 }}
                    viewport={{ once: false }}
                    className="absolute bottom-[20%] right-[10%] md:right-[20%] max-w-xl text-right"
                >
                    <p className="font-inter text-xl md:text-3xl text-[#f0e6d3]/90">
                        We&apos;d talk until 5am about nothing and everything.
                    </p>
                </motion.div>
            </JourneySection>

            {/* Subsection 3 */}
            <JourneySection>
                <div className="flex flex-col gap-12 text-center">
                    <motion.p
                        initial={{ opacity: 0, filter: "blur(10px)" }}
                        whileInView={{ opacity: 1, filter: "blur(0px)" }}
                        transition={{ duration: 1 }}
                        viewport={{ once: false }}
                        className="font-inter text-2xl md:text-4xl text-[#b8a9c9]"
                    >
                        Then we lost each other for a while.
                    </motion.p>

                    <motion.p
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 1, delay: 0.5 }}
                        viewport={{ once: false }}
                        className="font-inter text-3xl md:text-5xl text-[#d4a574] font-medium"
                    >
                        You came back.
                    </motion.p>
                </div>
            </JourneySection>

            {/* Subsection 4 */}
            <JourneySection>
                <div className="max-w-3xl text-center space-y-8">
                    <motion.p
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        transition={{ duration: 1 }}
                        viewport={{ once: false }}
                        className="font-inter text-2xl md:text-4xl text-[#f0e6d3]"
                    >
                        You tried to reject me in person...
                    </motion.p>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 1.5 }}
                        viewport={{ once: false }}
                        className="font-cormorant text-4xl md:text-6xl text-[#f0e6d3] italic"
                    >
                        ...but you couldn&apos;t.
                    </motion.p>
                </div>
            </JourneySection>
        </>
    );
}

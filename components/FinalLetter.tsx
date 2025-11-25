"use client";

import { motion } from "framer-motion";
import { useState } from "react";

export default function FinalLetter() {
    const [isOpen, setIsOpen] = useState(false);
    const [showPS, setShowPS] = useState(false);

    const handleReplay = () => {
        window.location.reload();
    };

    return (
        <section className="h-screen w-full bg-rose-100 flex items-center justify-center relative">
            {!isOpen ? (
                <motion.div
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    onClick={() => setIsOpen(true)}
                    className="cursor-pointer text-9xl drop-shadow-2xl"
                >
                    💌
                    <p className="text-xl font-bold text-deepPink text-center mt-4 animate-bounce">
                        Open me!
                    </p>
                </motion.div>
            ) : (
                <motion.div
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="bg-white p-8 md:p-12 rounded-lg shadow-2xl max-w-2xl mx-4 relative rotate-1"
                >
                    <div className="prose prose-pink prose-lg font-quicksand">
                        <p>I know you hate this stuff.</p>
                        <p>But you smiled, didn&apos;t you?</p>
                        <p>Happy 21st, Ruby.</p>
                        <p>You&apos;re loved more than you know.</p>
                        <p className="text-right font-bold">- Your annoying person who made this</p>
                    </div>

                    {!showPS ? (
                        <button
                            onClick={() => setShowPS(true)}
                            className="mt-8 text-sm text-gray-400 hover:text-deepPink transition-colors"
                        >
                            P.S.
                        </button>
                    ) : (
                        <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            className="mt-4 pt-4 border-t border-gray-100"
                        >
                            <p className="font-bold text-deepPink">P.S. - I lied, one more thing...</p>
                            <button
                                onClick={handleReplay}
                                className="mt-4 px-6 py-2 bg-deepPink text-white rounded-full font-bold hover:bg-rose-600 transition-colors shadow-lg"
                            >
                                REPLAY? ↺
                            </button>
                        </motion.div>
                    )}
                </motion.div>
            )}
        </section>
    );
}

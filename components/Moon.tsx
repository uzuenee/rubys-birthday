"use client";

import { motion } from "framer-motion";

export default function Moon() {
    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 2, ease: "easeOut" }}
            className="relative w-64 h-64 md:w-96 md:h-96 rounded-full"
            style={{
                background: "radial-gradient(circle at 30% 30%, #f5f5f5, #d4d4d4 20%, #737373 60%, #171717 100%)",
                boxShadow: `
          inset -20px -20px 50px rgba(0,0,0,0.5),
          0 0 50px rgba(255,255,255,0.1),
          0 0 100px rgba(184, 169, 201, 0.2)
        `
            }}
        >
            {/* Craters */}
            <div className="absolute top-[20%] left-[25%] w-[15%] h-[15%] rounded-full bg-black/10 shadow-[inset_2px_2px_4px_rgba(0,0,0,0.3)] opacity-60" />
            <div className="absolute top-[45%] left-[60%] w-[20%] h-[20%] rounded-full bg-black/10 shadow-[inset_3px_3px_6px_rgba(0,0,0,0.3)] opacity-50" />
            <div className="absolute top-[65%] left-[30%] w-[10%] h-[10%] rounded-full bg-black/10 shadow-[inset_1px_1px_3px_rgba(0,0,0,0.3)] opacity-70" />

            {/* Subtle rotation animation overlay */}
            <div
                className="absolute inset-0 rounded-full mix-blend-overlay opacity-30 animate-[spin_60s_linear_infinite]"
                style={{
                    background: "conic-gradient(from 0deg, transparent 0%, rgba(255,255,255,0.1) 50%, transparent 100%)"
                }}
            />
        </motion.div>
    );
}

"use client";

import { motion } from "framer-motion";
import { useEffect, useState, useRef } from "react";

const messages = [
    "hey",
    "you're beautiful",
    "just thought you should know",
    "okay bye",
    "wait",
    "you're REALLY beautiful",
    "like seriously",
    "okay now bye",
    "WAIT",
    "one more thing",
    "i love you",
    "okay NOW bye",
    "...",
    "you still there?",
    "good. you're cute.",
    "okay for real bye",
    "wait i forgot",
    "your smile >>",
    "okay done spamming",
    "jk love you"
];

export default function SpamMessages() {
    const [visibleMessages, setVisibleMessages] = useState<string[]>([]);
    const containerRef = useRef<HTMLDivElement>(null);
    const isInView = useRef(false);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting && !isInView.current) {
                    isInView.current = true;
                    startSpam();
                }
            },
            { threshold: 0.5 }
        );

        if (containerRef.current) {
            observer.observe(containerRef.current);
        }

        return () => observer.disconnect();
    }, []);

    const startSpam = () => {
        let i = 0;
        const interval = setInterval(() => {
            if (i < messages.length) {
                setVisibleMessages(prev => [...prev, messages[i]]);
                i++;
            } else {
                clearInterval(interval);
            }
        }, 800); // New message every 800ms
    };

    const messagesEndRef = useRef<HTMLDivElement>(null);
    const scrollContainerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (scrollContainerRef.current) {
            scrollContainerRef.current.scrollTop = scrollContainerRef.current.scrollHeight;
        }
    }, [visibleMessages]);

    return (
        <section ref={containerRef} className="h-screen w-full flex items-center justify-center bg-white relative overflow-hidden">
            <div className="w-full max-w-md bg-gray-100 h-[80vh] rounded-3xl shadow-2xl border-4 border-gray-200 flex flex-col overflow-hidden">
                {/* Header */}
                <div className="bg-gray-200 p-4 flex items-center gap-3 border-b border-gray-300">
                    <div className="w-10 h-10 bg-rose-300 rounded-full flex items-center justify-center text-white font-bold">❤️</div>
                    <div>
                        <p className="font-bold text-gray-800">My Favorite Person</p>
                        <p className="text-xs text-gray-500">Active now</p>
                    </div>
                </div>

                {/* Messages Area */}
                <div ref={scrollContainerRef} className="flex-1 p-4 overflow-y-auto space-y-3 flex flex-col">
                    {visibleMessages.map((msg, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, x: -20, scale: 0.8 }}
                            animate={{ opacity: 1, x: 0, scale: 1 }}
                            className="self-start bg-rose-400 text-white px-4 py-2 rounded-2xl rounded-tl-none max-w-[80%] shadow-sm"
                        >
                            {msg}
                        </motion.div>
                    ))}
                    <div ref={messagesEndRef} />
                </div>
            </div>
        </section>
    );
}

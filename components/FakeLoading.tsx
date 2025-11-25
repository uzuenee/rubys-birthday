"use client";

import { motion } from "framer-motion";
import { useState, useEffect, useRef } from "react";
import confetti from "canvas-confetti";

const messages = [
    { p: 10, text: "Adding love..." },
    { p: 30, text: "Increasing affection..." },
    { p: 50, text: "Making it extra cheesy..." },
    { p: 70, text: "She's gonna hate this (but secretly love it)..." },
    { p: 90, text: "Almost done being annoying..." },
    { p: 100, text: "HAPPY 21st BIRTHDAY!" }
];

export default function FakeLoading() {
    const [started, setStarted] = useState(false);
    const [progress, setProgress] = useState(0);
    const [message, setMessage] = useState(messages[0].text);
    const [audioProgress, setAudioProgress] = useState(0);
    const [audioError, setAudioError] = useState(false);
    const audioRef = useRef<HTMLAudioElement | null>(null);

    useEffect(() => {
        if (!started) return;

        // Much faster loading: 20ms interval = 2 seconds total for 100 steps
        const interval = setInterval(() => {
            setProgress(prev => {
                if (prev >= 100) {
                    clearInterval(interval);
                    return 100;
                }
                return prev + 1;
            });
        }, 20);

        return () => clearInterval(interval);
    }, [started]);

    useEffect(() => {
        const currentMsg = messages.find(m => m.p >= progress);
        if (currentMsg) setMessage(currentMsg.text);

        if (progress === 100) {
            confetti({
                particleCount: 200,
                spread: 160,
                origin: { y: 0.6 }
            });

            // Play the audio
            if (audioRef.current) {
                audioRef.current.volume = 1.0;
                const playPromise = audioRef.current.play();

                if (playPromise !== undefined) {
                    playPromise.catch(error => {
                        console.error("Audio playback failed:", error);
                        setAudioError(true);
                    });
                }
            }
        }
    }, [progress]);

    // Update audio progress
    useEffect(() => {
        const audio = audioRef.current;
        if (!audio) return;

        const updateProgress = () => {
            if (audio.duration) {
                const progress = (audio.currentTime / audio.duration) * 100;
                setAudioProgress(progress);
            }
        };

        audio.addEventListener('timeupdate', updateProgress);
        audio.addEventListener('error', (e) => {
            console.error("Audio error:", e);
            setAudioError(true);
        });

        return () => {
            audio.removeEventListener('timeupdate', updateProgress);
        };
    }, []);

    return (
        <section className="h-screen w-full bg-gray-50 flex flex-col items-center justify-center px-8">
            {/* Audio element pointing to root public folder */}
            <audio
                ref={audioRef}
                src="/Dandelions.mp3"
                preload="auto"
            />

            {!started ? (
                <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => {
                        setStarted(true);
                        // Prime the audio on user interaction (mute play)
                        if (audioRef.current) {
                            audioRef.current.volume = 0;
                            audioRef.current.play().then(() => {
                                audioRef.current!.pause();
                                audioRef.current!.currentTime = 0;
                            }).catch(e => console.log("Audio priming failed", e));
                        }
                    }}
                    className="px-8 py-4 bg-deepPink text-white rounded-full text-xl font-bold shadow-lg"
                >
                    Reveal Birthday Surprise 🎁
                </motion.button>
            ) : (
                <>
                    <h2 className="text-2xl font-quicksand font-bold text-gray-600 mb-12">Loading your birthday surprise...</h2>

                    {/* Main Loading Bar */}
                    <div className="w-full max-w-2xl bg-gray-200 h-8 rounded-full overflow-hidden relative shadow-inner">
                        <motion.div
                            className="h-full bg-deepPink relative"
                            style={{ width: `${progress}%` }}
                        >
                            <div className="absolute inset-0 bg-white/20 animate-pulse" />
                        </motion.div>
                    </div>

                    <p className="mt-4 text-xl font-bold text-deepPink h-8 text-center">
                        {progress}% - {message}
                    </p>

                    {/* Audio Player Section */}
                    {progress === 100 && (
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="w-full max-w-2xl mt-8 bg-white p-6 rounded-xl shadow-lg border border-gray-100"
                        >
                            <div className="flex items-center justify-between mb-2">
                                <p className="text-sm font-bold text-gray-600">Now Playing: Dandelions - Ruth B</p>
                                {audioError && <p className="text-xs text-red-500">Audio file not found or blocked</p>}
                            </div>

                            <div className="w-full bg-gray-200 h-4 rounded-full overflow-hidden relative cursor-pointer" onClick={(e) => {
                                if (audioRef.current && audioRef.current.duration) {
                                    const rect = e.currentTarget.getBoundingClientRect();
                                    const x = e.clientX - rect.left;
                                    const percentage = x / rect.width;
                                    audioRef.current.currentTime = percentage * audioRef.current.duration;
                                }
                            }}>
                                <motion.div
                                    className="h-full bg-red-500 relative"
                                    style={{ width: `${audioProgress}%` }}
                                >
                                    <div className="absolute right-0 top-0 bottom-0 w-1 bg-red-600 shadow-sm" />
                                </motion.div>
                            </div>

                            <div className="flex justify-between mt-2 text-xs text-gray-400">
                                <span>{audioRef.current ? formatTime(audioRef.current.currentTime) : "0:00"}</span>
                                <span>{audioRef.current ? formatTime(audioRef.current.duration) : "0:00"}</span>
                            </div>

                            <div className="flex justify-center mt-4 gap-4">
                                <button
                                    onClick={() => audioRef.current?.play()}
                                    className="p-2 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-600"
                                >
                                    ▶️ Play
                                </button>
                                <button
                                    onClick={() => audioRef.current?.pause()}
                                    className="p-2 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-600"
                                >
                                    ⏸️ Pause
                                </button>
                            </div>
                        </motion.div>
                    )}
                </>
            )}
        </section>
    );
}

function formatTime(seconds: number) {
    if (!seconds) return "0:00";
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
}

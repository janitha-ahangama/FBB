"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Loader2, ArrowRight, CheckCircle2 } from "lucide-react";

export function ContactForm() {
    const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setStatus("loading");

        const formData = new FormData(e.currentTarget);
        const data = {
            name: formData.get("name"),
            email: formData.get("email"),
            message: formData.get("message"),
        };

        try {
            const res = await fetch("/api/contact", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(data),
            });

            if (res.ok) {
                setStatus("success");
            } else {
                setStatus("error");
            }
        } catch (error) {
            setStatus("error");
        }
    };

    return (
        <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.9 }}
            className="w-full max-w-md mx-auto py-12 px-4 relative z-10 perspective-1000"
        >
            <div className="bg-black/40 backdrop-blur-xl border border-white/10 p-8 rounded-2xl relative overflow-hidden group hover:border-lime-neon/30 transition-colors duration-500">

                {/* Animated gradient accent */}
                <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-lime-neon to-transparent opacity-50" />

                <h2 className="text-2xl font-bold uppercase tracking-wider mb-6 text-white font-mono">
                    Join the Waitlist
                </h2>

                {status === "success" ? (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="flex flex-col items-center justify-center py-8 text-center"
                    >
                        <CheckCircle2 className="w-16 h-16 text-lime-neon mb-4 neon-text-lime" />
                        <p className="text-xl font-bold font-mono text-white">You're on the list.</p>
                        <p className="text-sm text-foreground/70 mt-2 font-mono">Keep an eye on your inbox.</p>
                    </motion.div>
                ) : (
                    <form onSubmit={handleSubmit} className="space-y-5">
                        <div className="relative">
                            <input
                                type="text"
                                name="name"
                                required
                                placeholder="Name"
                                className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-white/30 focus:outline-none focus:border-purple-vibrant focus:ring-1 focus:ring-purple-vibrant transition-all font-mono"
                            />
                        </div>

                        <div className="relative">
                            <input
                                type="email"
                                name="email"
                                required
                                placeholder="Email Address"
                                className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-white/30 focus:outline-none focus:border-cyan-neon focus:ring-1 focus:ring-cyan-neon transition-all font-mono"
                            />
                        </div>

                        <div className="relative">
                            <textarea
                                name="message"
                                placeholder="Optional Message (Sizes, Socials?)"
                                rows={3}
                                className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-white/30 focus:outline-none focus:border-lime-neon focus:ring-1 focus:ring-lime-neon transition-all font-mono resize-none"
                            />
                        </div>

                        {status === "error" && (
                            <p className="text-red-500 text-sm font-mono mt-1">Something went wrong. Try again.</p>
                        )}

                        <button
                            type="submit"
                            disabled={status === "loading"}
                            className="w-full group relative overflow-hidden bg-white text-black font-bold uppercase tracking-widest py-4 rounded-lg flex items-center justify-center font-mono hover:bg-transparent hover:text-white transition-colors duration-300 border border-white disabled:opacity-50"
                        >
                            <div className="absolute inset-0 bg-gradient-to-r from-lime-neon to-cyan-neon opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10" />

                            {status === "loading" ? (
                                <Loader2 className="w-5 h-5 animate-spin" />
                            ) : (
                                <>
                                    <span>Notify Me</span>
                                    <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                                </>
                            )}
                        </button>
                    </form>
                )}
            </div>
        </motion.section>
    );
}

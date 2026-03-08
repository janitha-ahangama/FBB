"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export function Hero() {
  return (
    <section className="relative flex flex-col items-center justify-center pt-32 pb-16 px-4 z-10 min-h-[70vh]">
      {/* Avatar Container */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="relative mb-8 mt-12"
      >
        {/* Neon Glow Behind Avatar */}
        <div className="absolute inset-0 bg-purple-vibrant/50 blur-[50px] rounded-full scale-[1.3] pointer-events-none" />

        {/* Avatar Floating Effect */}
        <motion.div
          animate={{ y: [0, -15, 0] }}
          transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
          className="relative w-64 h-48 md:w-64 md:h-64 rounded-full border-4 border-lime-neon neon-border-lime overflow-hidden bg-black/50 backdrop-blur-sm flex items-center justify-center"
        >
          {/* Change this src path to match the user's provided avatar file name in public directory */}
          <Image
            src="/assets/fbb_avatar.png"
            alt="Brand Avatar"
            fill
            className="object-cover object-top p-1"
            priority
          />
        </motion.div>
      </motion.div>

      {/* Hero Typography */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.3 }}
        className="text-center w-full max-w-4xl"
      >
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-black uppercase tracking-tighter mb-6 leading-tight">
          <span className="text-white drop-shadow-[0_0_15px_rgba(255,255,255,0.3)]">
            Fake by
          </span>
          <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-vibrant via-cyan-neon to-lime-neon neon-text-purple">
            Bastard
          </span>
        </h1>
        <p className="text-xl md:text-2xl text-foreground/80 font-mono tracking-[0.3em] uppercase max-w-2xl mx-auto">
          - The Real Fake -<br className="md:hidden" />
        </p>
      </motion.div>
    </section>
  );
}

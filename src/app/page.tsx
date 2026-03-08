"use client";

import { Hero } from "@/components/Hero";
import { ContactForm } from "@/components/ContactForm";
import Image from "next/image";
import { motion } from "framer-motion";

export default function Home() {
  return (
    <main className="relative min-h-screen flex flex-col items-center justify-start overflow-x-hidden pt-10 pb-24 bg-black">

      {/* Brand Logo Header */}
      <header className="absolute top-8 left-0 w-full flex justify-center z-50 pointer-events-none">
        <div className="relative w-40 h-20 md:w-96 md:h-48">
          <Image
            src="/assets/fbb_logo.png"
            alt="Fake by Bastard Logo"
            fill
            className="object-contain"
            priority
          />
        </div>
      </header>

      {/* Subtle Futuristic Animated Glows */}
      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        className="absolute top-[10%] -left-1/4 w-[60vw] h-[60vw] bg-purple-vibrant/20 blur-[150px] rounded-full pointer-events-none mix-blend-screen -z-10"
      />
      <motion.div
        animate={{
          scale: [1, 1.3, 1],
          opacity: [0.2, 0.4, 0.2],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 1
        }}
        className="absolute bottom-[10%] -right-1/4 w-[60vw] h-[60vw] bg-cyan-neon/20 blur-[150px] rounded-full pointer-events-none mix-blend-screen -z-10"
      />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[40vw] h-[40vw] bg-lime-neon/10 blur-[180px] rounded-full pointer-events-none mix-blend-screen -z-10" />


      <Hero />

      <div className="w-full max-w-md mx-auto flex flex-col gap-8 items-center justify-center mt-10 lg:mt-0 relative z-20 px-4">
        <ContactForm />
      </div>

      <footer className="w-full text-center mt-24 text-white/30 font-mono text-xs tracking-widest uppercase relative z-20">
        © {new Date().getFullYear()} Fake by Bastard. All rights reserved.
      </footer>
    </main>
  );
}

"use client";

import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden px-6 py-28">
      {/* Background Glow */}
      <div className="absolute top-0 left-20 w-[500px] h-[500px] rounded-full bg-amber-200/20 blur-[140px]" />

<div className="absolute bottom-0 right-20 w-[500px] h-[500px] rounded-full bg-rose-200/20 blur-[140px]" />

      <div className="relative max-w-6xl mx-auto text-center">

        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
         className="inline-flex items-center rounded-full border border-[#D4AF37]/20 px-6 py-3 text-sm bg-white/60 backdrop-blur-xl shadow-lg"
        >
          ✨ AI Powered Beauty Intelligence
        </motion.div>

        {/* Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
         className="font-[var(--font-playfair)] text-6xl md:text-8xl lg:text-[96px] font-medium leading-[0.95] mt-8 tracking-[-0.04em]"
        >
          Book the Look.
          <br />
          Not Just the Salon.
        </motion.h1>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="max-w-2xl mx-auto mt-8 text-xl text-gray-600 leading-relaxed"
        >
          Describe your occasion, style and preferences.
          AURA finds the right stylist, salon and beauty plan for you.
        </motion.p>

        {/* Search Box */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mt-12 flex flex-col md:flex-row gap-4 max-w-4xl mx-auto"
        >
          <input
            type="text"
            placeholder="I have an engagement in Mumbai and want a soft glam look..."
            className="flex-1 rounded-full border border-gray-200 bg-white px-8 py-5 shadow-sm outline-none"
          />

          <button className="rounded-full bg-black text-white px-10 py-5 hover:scale-105 transition-all duration-500 shadow-xl">
            Find My Look
          </button>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.8 }}
          className="grid md:grid-cols-3 gap-6 mt-20"
        >
          <div className="luxury-card rounded-3xl p-8 transition-all duration-500 hover:-translate-y-2">
            <h3 className="text-4xl font-bold">50+</h3>
            <p className="text-gray-600 mt-2">
              Verified Salons
            </p>
          </div>

          <div className="bg-white rounded-3xl p-8 shadow-sm border">
            <h3 className="text-4xl font-bold">96%</h3>
            <p className="text-gray-600 mt-2">
              Match Accuracy
            </p>
          </div>

          <div className="bg-white rounded-3xl p-8 shadow-sm border">
            <h3 className="text-4xl font-bold">AI</h3>
            <p className="text-gray-600 mt-2">
              Beauty Passport Memory
            </p>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
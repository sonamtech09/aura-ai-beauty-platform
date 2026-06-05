"use client";

import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden px-6 py-28">
      {/* Background Glow */}
      <div className="absolute top-20 left-1/2 -translate-x-1/2 w-[700px] h-[700px] rounded-full bg-orange-200/20 blur-3xl" />

      <div className="relative max-w-6xl mx-auto text-center">

        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center rounded-full border border-gray-300 px-5 py-2 text-sm bg-white/70 backdrop-blur"
        >
          ✨ AI Powered Beauty Intelligence
        </motion.div>

        {/* Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="font-[var(--font-playfair)] text-5xl md:text-7xl font-medium leading-tight mt-8"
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
          className="max-w-3xl mx-auto mt-8 text-lg text-gray-600"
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

          <button className="rounded-full bg-black text-white px-8 py-5 hover:scale-105 transition duration-300">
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
          <div className="bg-white rounded-3xl p-8 shadow-sm border">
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
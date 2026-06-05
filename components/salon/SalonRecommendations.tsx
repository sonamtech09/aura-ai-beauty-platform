"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import BookingModal from "../booking/BookingModal";

export default function SalonRecommendations() {
  const salons = [
    {
      name: "Velvet Studio Mumbai",
      match: "96%",
      rating: "4.9",
      image: "/salons/salon1.jpg",
    },
    {
      name: "Glow Lounge Mumbai",
      match: "93%",
      rating: "4.8",
      image: "/salons/salon2.jpg",
    },
    {
      name: "Luxe Beauty Studio",
      match: "91%",
      rating: "4.7",
      image: "/salons/salon3.jpg",
    },
  ];

  return (
    <section
      id="salons"
      className="max-w-6xl mx-auto px-6 py-20"
    >
      <h2 className="text-4xl font-medium text-center mb-12">
        Recommended Salons
      </h2>

      <div className="grid md:grid-cols-3 gap-6">
        {salons.map((salon) => (
          <motion.div
            key={salon.name}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="bg-white border rounded-3xl p-6 shadow-md hover:shadow-2xl transition-all duration-500 hover:-translate-y-3"
          >
            <div className="relative h-56 rounded-2xl overflow-hidden mb-4">
              <Image
                src={salon.image}
                alt={salon.name}
                fill
                className="object-cover"
              />

              <div className="absolute top-3 right-3 bg-white px-3 py-1 rounded-full text-sm font-semibold shadow">
                {salon.match}
              </div>
            </div>

            <h3 className="text-xl font-semibold">
              {salon.name}
            </h3>

            <p className="text-gray-600 mt-2">
              ⭐ {salon.rating}
            </p>

            <p className="font-semibold mt-2">
              AI Match: {salon.match}
            </p>

            <div className="mt-6">
              <BookingModal />
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
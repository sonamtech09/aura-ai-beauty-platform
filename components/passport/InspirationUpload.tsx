"use client";

import { useState } from "react";

export default function InspirationUpload() {
  const [image, setImage] = useState<string | null>(null);

  const handleImage = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];

    if (!file) return;

    const imageUrl = URL.createObjectURL(file);
    setImage(imageUrl);
  };

  return (
    <section className="max-w-5xl mx-auto px-6 py-20">
      <div className="text-center mb-10">
        <h2 className="text-5xl font-medium">
          Upload Inspiration Image
        </h2>

        <p className="text-gray-600 mt-4">
          Show AURA the look you want.
        </p>
      </div>

      <div className="bg-white border rounded-3xl p-10 shadow-sm">
        <input
          type="file"
          accept="image/*"
          onChange={handleImage}
          className="mb-6"
        />
{image && (
  <div className="space-y-6">
    <img
      src={image}
      alt="Uploaded Inspiration"
      className="w-full max-h-[500px] object-cover rounded-2xl"
    />

    <div className="mt-8 rounded-3xl border bg-[#FAF7F2] p-8">
      <h3 className="text-3xl font-[var(--font-playfair)] mb-8">
        ✨ AI Beauty Analysis
      </h3>

      <div className="grid md:grid-cols-2 gap-6">
        <div>
          <p className="text-gray-500">Detected Style</p>
          <p className="font-semibold text-lg">Soft Glam Bridal</p>
        </div>

        <div>
          <p className="text-gray-500">Confidence</p>
          <p className="font-semibold text-lg">96%</p>
        </div>

        <div>
          <p className="text-gray-500">Recommended Stylist</p>
          <p className="font-semibold text-lg">Ananya Sharma</p>
        </div>

        <div>
          <p className="text-gray-500">Recommended Salon</p>
          <p className="font-semibold text-lg">Velvet Studio Mumbai</p>
        </div>

        <div>
          <p className="text-gray-500">Estimated Budget</p>
          <p className="font-semibold text-lg">
            ₹4,500 - ₹7,000
          </p>
        </div>

        <div>
          <p className="text-gray-500">Match Score</p>
          <p className="font-semibold text-lg">
            AI Match: 96%
          </p>
        </div>
      </div>
    </div>
  </div>
)}
      </div>
    </section>
  );
}
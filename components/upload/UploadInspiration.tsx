"use client";

import { useState } from "react";

export default function UploadInspiration() {
  const [preview, setPreview] = useState<string | null>(null);
  const [showAnalysis, setShowAnalysis] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleImage = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];

    if (file) {
      setPreview(URL.createObjectURL(file));
      setShowAnalysis(false);
    }
  };

  const handleAnalyze = () => {
    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      setShowAnalysis(true);
    }, 2000);
  };

  return (
    <section className="max-w-6xl mx-auto px-6 py-24">
      <div className="text-center mb-12">
        <h2 className="font-[var(--font-playfair)] text-5xl font-medium">
          Upload Inspiration Image
        </h2>

        <p className="text-gray-600 mt-4">
          Show AURA the exact look you want.
        </p>
      </div>

      <div className="bg-white rounded-3xl border shadow-sm p-10">
        <label className="cursor-pointer block">
          <div className="border-2 border-dashed border-gray-300 rounded-3xl p-12 text-center hover:border-black transition">
            <p className="text-lg font-medium">
              Click to Upload Inspiration Photo
            </p>

            <p className="text-gray-500 mt-2">
              JPG, PNG up to 10MB
            </p>

            <input
              type="file"
              accept="image/*"
              onChange={handleImage}
              className="hidden"
            />
          </div>
        </label>

        {preview && (
          <>
            <div className="mt-8">
              <img
                src={preview}
                alt="Preview"
                className="w-full max-h-[500px] object-cover rounded-3xl"
              />
            </div>

            <button
              onClick={handleAnalyze}
              className="w-full mt-6 bg-black text-white py-4 rounded-2xl hover:opacity-90 transition"
            >
              {loading
                ? "Analyzing Image..."
                : "Generate AI Recommendations"}
            </button>
          </>
        )}

        {showAnalysis && (
          <div className="mt-8 rounded-3xl border bg-[#FAF7F2] p-8">
            <h3 className="text-3xl font-[var(--font-playfair)] mb-8">
              ✨ AI Beauty Analysis
            </h3>

            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <p className="text-gray-500">Detected Style</p>
                <p className="font-semibold text-lg">
                  Soft Glam Bridal
                </p>
              </div>

              <div>
                <p className="text-gray-500">Confidence</p>
                <p className="font-semibold text-lg">
                  96%
                </p>
              </div>

              <div>
                <p className="text-gray-500">Recommended Stylist</p>
                <p className="font-semibold text-lg">
                  Ananya Sharma
                </p>
              </div>

              <div>
                <p className="text-gray-500">Recommended Salon</p>
                <p className="font-semibold text-lg">
                  Velvet Studio Mumbai
                </p>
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
        )}
      </div>
    </section>
  );
}
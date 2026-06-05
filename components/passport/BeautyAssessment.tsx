"use client";

import { useState } from "react";

export default function BeautyAssessment() {
  const [gender, setGender] = useState("");
  const [occasion, setOccasion] = useState("");
  const [style, setStyle] = useState("");
  const [loading, setLoading] = useState(false);
  const [showResult, setShowResult] = useState(false);

  const handleGenerate = () => {
    if (!gender || !occasion || !style) {
      alert("Please complete all fields");
      return;
    }

    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      setShowResult(true);
    }, 2000);
  };

  let recommendation;

if (
  gender === "Female" &&
  occasion === "Wedding" &&
  style === "Soft Glam"
) {
  recommendation = {
    stylist: "Ananya Sharma",
    salon: "Velvet Studio Mumbai",
    confidence: "96%",
  };
} else if (
  gender === "Female" &&
  occasion === "Party" &&
  style === "Bold"
) {
  recommendation = {
    stylist: "Riya Kapoor",
    salon: "Glow Lounge Mumbai",
    confidence: "93%",
  };
} else if (
  gender === "Female" &&
  occasion === "Engagement" &&
  style === "Luxury"
) {
  recommendation = {
    stylist: "Priya Malhotra",
    salon: "Luxe Beauty Studio",
    confidence: "95%",
  };
} else if (
  gender === "Male" &&
  occasion === "Wedding Groom"
) {
  recommendation = {
    stylist: "Rahul Verma",
    salon: "Urban Groom Studio",
    confidence: "94%",
  };
} else if (
  gender === "Male" &&
  occasion === "Professional Look"
) {
  recommendation = {
    stylist: "Arjun Singh",
    salon: "Elite Men Studio",
    confidence: "92%",
  };
} else if (
  gender === "Male" &&
  occasion === "Beard Styling"
) {
  recommendation = {
    stylist: "Karan Mehta",
    salon: "The Beard Lab",
    confidence: "91%",
  };
} else {
  recommendation = {
    stylist: "AURA AI Match",
    salon: "Recommended Salon",
    confidence: "90%",
  };
}

  return (
    <section className="max-w-5xl mx-auto px-6 py-24">
      <div className="text-center mb-12">
        <h2 className="text-5xl font-medium">
          Create Your Beauty Passport
        </h2>

        <p className="text-gray-600 mt-4">
          Answer a few questions and let AURA build your profile.
        </p>
      </div>

      <div className="bg-white rounded-3xl p-10 border shadow-sm">

        {/* Gender */}
        <div className="mb-8">
          <label className="block mb-3 font-semibold">
            Who is this for?
          </label>

          <select
            value={gender}
            onChange={(e) => setGender(e.target.value)}
            className="w-full border rounded-xl p-4"
          >
            <option value="">Select Gender</option>
            <option>Female</option>
            <option>Male</option>
          </select>
        </div>

        {/* Occasion */}
        <div className="mb-8">
          <label className="block mb-3 font-semibold">
            What's your occasion?
          </label>

          <select
            value={occasion}
            onChange={(e) => setOccasion(e.target.value)}
            className="w-full border rounded-xl p-4"
          >
            <option value="">Select Occasion</option>

            {gender === "Male" ? (
              <>
                <option>Wedding Groom</option>
                <option>Professional Look</option>
                <option>Party Look</option>
                <option>Beard Styling</option>
              </>
            ) : (
              <>
                <option>Wedding</option>
                <option>Engagement</option>
                <option>Party</option>
                <option>Daily Look</option>
              </>
            )}
          </select>
        </div>

        {/* Style */}
        <div className="mb-8">
          <label className="block mb-3 font-semibold">
            Preferred Style
          </label>

          <select
            value={style}
            onChange={(e) => setStyle(e.target.value)}
            className="w-full border rounded-xl p-4"
          >
            <option value="">Select Style</option>

            {gender === "Male" ? (
              <>
                <option>Classic</option>
                <option>Professional</option>
                <option>Luxury Groom</option>
                <option>Modern</option>
              </>
            ) : (
              <>
                <option>Soft Glam</option>
                <option>Natural</option>
                <option>Luxury</option>
                <option>Bold</option>
              </>
            )}
          </select>
        </div>

        <button
          onClick={handleGenerate}
          className="w-full bg-black text-white rounded-xl py-4"
        >
          {loading
            ? "Generating Beauty Passport..."
            : "Generate Beauty Passport"}
        </button>

        {showResult && (
          <div className="mt-10 p-8 rounded-3xl border bg-[#FAF7F2]">
            <h3 className="text-3xl font-semibold mb-6">
              Your AI Beauty Passport
            </h3>

            <p>
              Gender: <strong>{gender}</strong>
            </p>

            <p>
              Occasion: <strong>{occasion}</strong>
            </p>

            <p>
              Style: <strong>{style}</strong>
            </p>

            <p>
              Match Confidence:
              <strong> {recommendation.confidence}</strong>
            </p>

            <p>
              Recommended Stylist:
              <strong> {recommendation.stylist}</strong>
            </p>

            <p>
              Recommended Salon:
              <strong> {recommendation.salon}</strong>
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
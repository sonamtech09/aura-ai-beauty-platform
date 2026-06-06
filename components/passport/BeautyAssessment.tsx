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
        <h2 className="font-[var(--font-playfair)] text-5xl md:text-6xl font-medium tracking-[-0.03em]">
          Create Your Beauty Passport
          </h2>
<p className="text-gray-600 mt-5 max-w-2xl mx-auto leading-relaxed text-lg">
  Tell AURA about your occasion, style and preferences.
  Our beauty intelligence engine will create a personalized beauty passport.
</p>
      </div>

      <div className="luxury-card rounded-[32px] p-10 md:p-14">

        {/* Gender */}
        <div className="mb-10">
  <div className="flex justify-between text-sm text-gray-500 mb-3">
    <span>Beauty Profile Setup</span>
    <span>Step 1 of 3</span>
  </div>

  <div className="h-2 bg-black/5 rounded-full overflow-hidden">
    <div className="h-full w-1/3 bg-black rounded-full"></div>
  </div>
</div>
        <div className="mb-8">
          <label className="block mb-3 font-semibold">
            Who is this for?
          </label>

          <select
            value={gender}
            onChange={(e) => setGender(e.target.value)}
            className="w-full rounded-2xl border border-black/10 bg-white/70 backdrop-blur px-5 py-4 outline-none transition-all duration-300 focus:border-black"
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
            className="w-full rounded-2xl border border-black/10 bg-white/70 backdrop-blur px-5 py-4 outline-none transition-all duration-300 focus:border-black"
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
            className="w-full rounded-2xl border border-black/10 bg-white/70 backdrop-blur px-5 py-4 outline-none transition-all duration-300 focus:border-black"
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
          className="w-full bg-black text-white rounded-2xl py-5 text-lg hover:scale-[1.01] transition-all duration-300 shadow-xl"
        >
          {loading
            ? "Generating Beauty Passport..."
            : "Generate Beauty Passport"}
        </button>

        {showResult && (
          
          <div className="mt-10 luxury-card rounded-[32px] p-10">
            <p className="text-sm uppercase tracking-[0.25em] text-[#B9923F] mb-3">
  AURA Intelligence
</p>

<h3 className="font-[var(--font-playfair)] text-4xl mb-8">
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
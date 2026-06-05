export default function HowItWorks() {
  const steps = [
    "Create Beauty Passport",
    "Describe Occasion",
    "Get AI Match",
    "Book With Confidence",
  ];

  return (
    <section id="how-it-works" className="py-20 px-8">
      <h2 className="text-4xl font-bold text-center mb-12">
        How It Works
      </h2>

      <div className="grid md:grid-cols-4 gap-6">
        {steps.map((step, index) => (
          <div
            key={index}
            className="p-6 rounded-2xl border bg-white"
          >
            <div className="text-3xl font-bold mb-4">
              {index + 1}
            </div>

            <h3 className="font-semibold">{step}</h3>
          </div>
        ))}
      </div>
    </section>
  );
}
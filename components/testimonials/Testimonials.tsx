export default function Testimonials() {
  const reviews = [
    {
      name: "Priya Sharma",
      review:
        "AURA helped me find the perfect bridal stylist. The recommendations felt surprisingly accurate.",
    },
    {
      name: "Rahul Verma",
      review:
        "Instead of searching through dozens of salons, I found the right grooming studio in minutes.",
    },
    {
      name: "Neha Kapoor",
      review:
        "The Beauty Passport feature makes every appointment feel personalized.",
    },
  ];

  return (
    <section className="max-w-6xl mx-auto px-6 py-20">
      <h2 className="text-4xl font-medium text-center mb-12">
        What Our Users Say
      </h2>

      <div className="grid md:grid-cols-3 gap-6">
        {reviews.map((review) => (
          <div
            key={review.name}
            className="bg-white border rounded-3xl p-6 shadow-sm"
          >
            <div className="text-yellow-500 text-xl mb-4">
              ⭐⭐⭐⭐⭐
            </div>

            <p className="text-gray-600">
              {review.review}
            </p>

            <p className="mt-6 font-semibold">
              {review.name}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
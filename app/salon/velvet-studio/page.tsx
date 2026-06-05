export default function SalonDetailPage() {
  return (
    <main className="min-h-screen bg-[#FAF7F2] px-6 py-16">
      <div className="max-w-6xl mx-auto">

        <img
          src="/salons/salon1.jpg"
          alt="Salon"
          className="w-full h-[500px] object-cover rounded-3xl"
        />

        <div className="mt-10">
          <h1 className="text-5xl font-[var(--font-playfair)]">
            Velvet Studio Mumbai
          </h1>

          <p className="text-gray-600 mt-3">
            Premium beauty salon specializing in bridal,
            engagement and luxury makeover services.
          </p>

          <div className="flex gap-6 mt-6">
            <div className="bg-white px-5 py-3 rounded-xl border">
              ⭐ 4.9 Rating
            </div>

            <div className="bg-white px-5 py-3 rounded-xl border">
              AI Match: 96%
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mt-12">

          <div className="bg-white p-8 rounded-3xl border">
            <h2 className="text-2xl font-semibold mb-4">
              Services
            </h2>

            <ul className="space-y-3">
              <li>Bridal Makeup</li>
              <li>Engagement Makeup</li>
              <li>Hair Styling</li>
              <li>Party Makeup</li>
              <li>Skin Treatments</li>
            </ul>
          </div>

          <div className="bg-white p-8 rounded-3xl border">
            <h2 className="text-2xl font-semibold mb-4">
              Top Stylist
            </h2>

            <p className="font-semibold text-xl">
              Ananya Sharma
            </p>

            <p className="text-gray-600 mt-2">
              Bridal Makeup Specialist
            </p>

            <p className="mt-4">
              8+ years experience helping clients achieve
              luxury beauty looks.
            </p>
          </div>

        </div>

        <button className="mt-12 w-full bg-black text-white py-5 rounded-2xl text-lg">
          Book Appointment
        </button>

      </div>
    </main>
  );
}
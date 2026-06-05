export default function PassportPreview() {
  return (
    <section className="max-w-6xl mx-auto px-6 py-24">
      <div className="text-center mb-12">
        <h2 className="font-[var(--font-playfair)] text-5xl font-medium">
          Your Beauty Passport
        </h2>

        <p className="text-gray-600 mt-4">
          A living beauty profile that gets smarter with every appointment.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        <div className="bg-white rounded-3xl p-8 shadow-sm border">
          <h3 className="font-semibold text-lg mb-4">
            Hair Profile
          </h3>

          <p>Type: Wavy</p>
          <p>Length: Medium</p>
          <p>Texture: Thick</p>
        </div>

        <div className="bg-white rounded-3xl p-8 shadow-sm border">
          <h3 className="font-semibold text-lg mb-4">
            Style Preferences
          </h3>

          <p>Soft Glam</p>
          <p>Elegant Looks</p>
          <p>Wedding Ready</p>
        </div>

        <div className="bg-white rounded-3xl p-8 shadow-sm border">
          <h3 className="font-semibold text-lg mb-4">
            AI Match Score
          </h3>

          <div className="text-5xl font-bold">
            96%
          </div>

          <p className="mt-3 text-gray-600">
            Match with Velvet Studio
          </p>
        </div>
      </div>
    </section>
  );
}
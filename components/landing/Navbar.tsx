export default function Navbar() {
  return (
    <nav className="w-full flex items-center justify-between px-8 lg:px-16 py-6 sticky top-0 bg-[#FAF7F2]/70 backdrop-blur-xl border-b border-black/5 z-50">
      
      <div>
        <h1 className="font-[var(--font-playfair)] text-4xl font-semibold tracking-wide">
          AURA
        </h1>
      </div>

      <div className="hidden md:flex gap-8 text-gray-700 font-medium">
        <a href="#home" className="hover:text-black">
          Home
        </a>

        <a href="#salons" className="hover:text-black">
          Salons
        </a>

        <a href="#how-it-works" className="hover:text-black">
          How It Works
        </a>
      </div>

      <button className="bg-black text-white px-6 py-3 rounded-full hover:scale-105 transition-all duration-300 shadow-lg">
  Beauty Passport
</button>
    </nav>
  );
}
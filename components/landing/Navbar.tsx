export default function Navbar() {
  return (
    <nav className="w-full flex items-center justify-between px-8 py-6 sticky top-0 bg-[#FAF7F2]/80 backdrop-blur z-50">
      
      <div>
        <h1 className="font-[var(--font-playfair)] text-4xl font-bold">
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

      <button className="bg-black text-white px-5 py-2 rounded-full">
        Login
      </button>
    </nav>
  );
}
export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur border-b border-gray-200">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-8 py-4">

        <div>
          <h1 className="text-2xl font-bold text-blue-700">
            🇮🇳 JanMitra AI
          </h1>
        </div>

        <div className="hidden md:flex gap-8 text-gray-600 font-medium">
          <a href="#features" className="hover:text-blue-700">
            Features
          </a>

          <a href="#demo" className="hover:text-blue-700">
            AI Demo
          </a>

          <a href="#dashboard" className="hover:text-blue-700">
            Dashboard
          </a>

          <a href="#maps" className="hover:text-blue-700">
            Maps
          </a>
        </div>

        <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg">
          Launch Platform
        </button>

      </div>
    </nav>
  );
}
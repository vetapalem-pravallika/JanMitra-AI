"use client";

export default function GoogleMap() {
  return (
    <section className="max-w-6xl mx-auto py-20 px-8">
      <h2 className="text-4xl font-bold text-center mb-3">
        🗺 Constituency Issue Hotspots
      </h2>
      <p className="text-center text-gray-600 mb-10">
        Sample visualization of development issue locations.
      </p>

      {/* Removed arbitrary class and used clean style mapping to eliminate the warning */}
      <div 
        className="relative w-full rounded-2xl overflow-hidden shadow-xl border border-gray-200"
        style={{ height: "500px" }}
      >
        <iframe
          title="Constituency Map"
          width="100%"
          height="100%"
          loading="lazy"
          allowFullScreen
          style={{ border: 0 }}
          src="https://maps.google.com/maps?q=Vijayawada&t=&z=10&ie=UTF8&iwloc=&output=embed"
        />

        {/* Sample Markers */}
        <div className="absolute top-24 left-36 bg-red-600 text-white px-3 py-2 rounded-xl shadow-lg">
          🔴 Water Supply
          <p className="text-xs mt-1">Ward 12 • Priority 96</p>
        </div>

        <div className="absolute top-56 right-40 bg-yellow-500 text-white px-3 py-2 rounded-xl shadow-lg">
          🟡 Road Repair
          <p className="text-xs mt-1">Ward 7 • Priority 91</p>
        </div>

        <div className="absolute bottom-24 left-64 bg-green-600 text-white px-3 py-2 rounded-xl shadow-lg">
          🟢 Healthcare
          <p className="text-xs mt-1">Ward 3 • Priority 88</p>
        </div>

        <div className="absolute bottom-32 right-52 bg-blue-600 text-white px-3 py-2 rounded-xl shadow-lg">
          🔵 School
          <p className="text-xs mt-1">Ward 9 • Priority 84</p>
        </div>
      </div>

      <div className="grid md:grid-cols-4 gap-6 mt-10">
        <div className="bg-red-50 rounded-xl p-5">
          <h3 className="font-bold text-red-700">🔴 Water</h3>
          <p className="text-gray-700">Priority: 96</p>
          <p className="text-gray-700">500 Families</p>
        </div>
        <div className="bg-yellow-50 rounded-xl p-5">
          <h3 className="font-bold text-yellow-700">🟡 Roads</h3>
          <p className="text-gray-700">Priority: 91</p>
          <p className="text-gray-700">12 Complaints</p>
        </div>
        <div className="bg-green-50 rounded-xl p-5">
          <h3 className="font-bold text-green-700">🟢 Healthcare</h3>
          <p className="text-gray-700">Priority: 88</p>
          <p className="text-gray-700">8 Complaints</p>
        </div>
        <div className="bg-blue-50 rounded-xl p-5">
          <h3 className="font-bold text-blue-700">🔵 Schools</h3>
          <p className="text-gray-700">Priority: 84</p>
          <p className="text-gray-700">6 Complaints</p>
        </div>
      </div>
    </section>
  );
}
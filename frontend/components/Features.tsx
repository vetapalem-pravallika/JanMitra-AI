const features = [
  {
    icon: "🎙️",
    title: "Voice Input",
    desc: "Citizens submit issues in their preferred language.",
  },
  {
    icon: "🖼️",
    title: "Image Analysis",
    desc: "Future enhancement for infrastructure image understanding.",
  },
  {
    icon: "📍",
    title: "Location Aware",
    desc: "Capture location for constituency-level insights.",
  },
  {
    icon: "🤖",
    title: "Gemini AI",
    desc: "Analyze and prioritize development issues.",
  },
  {
    icon: "📊",
    title: "Analytics",
    desc: "Visualize trends and issue categories.",
  },
  {
    icon: "🗺️",
    title: "Heatmaps",
    desc: "Planned visualization of issue hotspots.",
  },
];

export default function Features() {
  return (
    <section id="features" className="py-24 bg-white">

      <div className="max-w-7xl mx-auto px-8">

        <h2 className="text-4xl font-bold text-center mb-14">
          Platform Features
        </h2>

        <div className="grid md:grid-cols-3 gap-8">

          {features.map((feature) => (

            <div
              key={feature.title}
              className="bg-white border rounded-2xl p-8 shadow hover:shadow-xl transition"
            >

              <div className="text-5xl mb-5">
                {feature.icon}
              </div>

              <h3 className="text-2xl font-bold mb-3">
                {feature.title}
              </h3>

              <p className="text-gray-600">
                {feature.desc}
              </p>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}
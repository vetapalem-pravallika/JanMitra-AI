export default function Analytics() {
  const stats = [
    {
      title: "Total Issues",
      value: "1,248",
      icon: "📋",
      color: "bg-blue-100",
    },
    {
      title: "Critical Issues",
      value: "186",
      icon: "🚨",
      color: "bg-red-100",
    },
    {
      title: "Average Priority",
      value: "84%",
      icon: "⭐",
      color: "bg-yellow-100",
    },
    {
      title: "Top Category",
      value: "Water Supply",
      icon: "🏆",
      color: "bg-green-100",
    },
  ];

  return (
    <section id="dashboard" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-8">

        <h2 className="text-4xl font-bold text-center mb-3">
          📊 Constituency Analytics
        </h2>

        <p className="text-center text-gray-600 mb-12">
          AI-powered insights for constituency development planning.
        </p>

        <div className="grid md:grid-cols-4 gap-6">

          {stats.map((item) => (
            <div
              key={item.title}
              className={`${item.color} rounded-2xl shadow-lg p-6 hover:scale-105 transition`}
            >
              <div className="text-4xl mb-4">{item.icon}</div>

              <h3 className="font-semibold text-gray-700">
                {item.title}
              </h3>

              <p className="text-3xl font-bold mt-2">
                {item.value}
              </p>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}
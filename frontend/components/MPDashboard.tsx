const developmentNeeds = [
  { rank: 1, category: "💧 Water Supply", priority: 96 },
  { rank: 2, category: "🛣 Road Repair", priority: 91 },
  { rank: 3, category: "🏥 Healthcare", priority: 88 },
  { rank: 4, category: "🏫 School Infrastructure", priority: 84 },
];

const departments = [
  "Water Resources",
  "Public Works",
  "Health Department",
  "Education Department",
];

export default function MPDashboard() {
  return (
    <section id="mp-dashboard" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-8">

        <h2 className="text-4xl font-bold text-center mb-3">
          🏛 MP Decision Dashboard
        </h2>

        <p className="text-center text-gray-600 mb-12">
          AI-powered constituency insights for data-driven development planning.
        </p>

        <div className="grid lg:grid-cols-2 gap-8">

          {/* Priority Ranking */}

          <div className="bg-white rounded-2xl shadow-lg p-8">

            <h3 className="text-2xl font-bold mb-6">
              📈 Priority Ranking
            </h3>

            {developmentNeeds.map((item) => (

              <div
                key={item.rank}
                className="flex justify-between items-center border-b py-4"
              >

                <div>

                  <p className="font-semibold">
                    #{item.rank} {item.category}
                  </p>

                </div>

                <div className="bg-blue-100 text-blue-700 px-4 py-2 rounded-full font-bold">
                  {item.priority}
                </div>

              </div>

            ))}

          </div>

          {/* AI Recommendation */}

          <div className="bg-white rounded-2xl shadow-lg p-8">

            <h3 className="text-2xl font-bold mb-6">
              🤖 AI Recommendation
            </h3>

            <div className="space-y-4">

              <Info
                title="Department"
                value="Water Resources"
              />

              <Info
                title="Ward"
                value="12"
              />

              <Info
                title="Affected Population"
                value="500 Families"
              />

              <Info
                title="Priority Score"
                value="96 / 100"
              />

              <Info
                title="Reason"
                value="Repeated complaints over the last 15 days indicate a critical drinking water shortage affecting essential daily life."
              />

              <Info
                title="Suggested Action"
                value="Repair damaged pipeline immediately and deploy emergency water tankers until normal supply is restored."
              />

              <Info
                title="Expected Impact"
                value="Reliable drinking water access restored for approximately 500 families."
              />

            </div>

          </div>

        </div>

        {/* Departments */}

        <div className="bg-white rounded-2xl shadow-lg mt-10 p-8">

          <h3 className="text-2xl font-bold mb-6">
            🏢 Recommended Departments
          </h3>

          <div className="grid md:grid-cols-4 gap-5">

            {departments.map((dept) => (

              <div
                key={dept}
                className="bg-blue-50 rounded-xl p-5 text-center font-semibold hover:bg-blue-100 transition"
              >
                {dept}
              </div>

            ))}

          </div>

        </div>

      </div>
    </section>
  );
}

function Info({
  title,
  value,
}: {
  title: string;
  value: string;
}) {
  return (
    <div className="border rounded-xl p-4">
      <p className="text-gray-500 text-sm">{title}</p>
      <p className="font-semibold mt-1">{value}</p>
    </div>
  );
}
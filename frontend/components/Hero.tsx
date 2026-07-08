export default function Hero() {
  return (
    <section className="bg-gradient-to-br from-blue-50 via-white to-indigo-100">

      <div className="max-w-7xl mx-auto text-center py-24 px-8">

        <div className="inline-block bg-blue-100 text-blue-700 px-5 py-2 rounded-full font-semibold mb-8">
          Powered by Gemini AI
        </div>

        <h1 className="text-6xl font-extrabold text-gray-900 leading-tight">

          AI-Powered

          <br />

          Constituency Development

          <span className="text-blue-700">
            {" "}Intelligence Platform
          </span>

        </h1>

        <p className="mt-8 text-xl text-gray-600 max-w-4xl mx-auto">

          Transforming citizen voices into actionable development priorities
          using AI-powered decision intelligence.

        </p>

        <div className="flex justify-center gap-5 mt-10">

          <a
            href="#demo"
            className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-xl font-semibold"
          >
            Submit Issue
          </a>

          <a
            href="#dashboard"
            className="border border-blue-600 text-blue-700 px-8 py-4 rounded-xl font-semibold hover:bg-blue-50"
          >
            View Dashboard
          </a>

        </div>

      </div>

    </section>
  );
}
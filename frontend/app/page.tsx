"use client";

import { useState } from "react";
import { analyzeIssue } from "../lib/api";
import { saveIssue } from "../lib/firestore";
import Hero from "../components/Hero";
import Features from "../components/Features";
import Analytics from "../components/Analytics";
import MPDashboard from "../components/MPDashboard";
import VoiceInput from "../components/VoiceInput";

export default function Home() {
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);

  const handleAnalyze = async () => {
    if (!description.trim()) return alert("Please describe the issue.");
    setLoading(true);
    try {
      // 1. Fetch analysis profile data from Gemini AI API
      const data = await analyzeIssue(description);
      setResult(data);

      // 2. Persist payload attributes straight downstream to Firestore collection
      await saveIssue({
        description,
        category: data.category,
        urgency: data.urgency,
        priority: data.priority_score,
        recommendation: data.recommendation,
      });

    } catch (error) {
      console.error(error);
      alert("Unable to process issue or save to database.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="bg-gray-50 min-h-screen">
      <Hero />
      <Features />

      {/* JanMitra Dynamic Problem Analysis Workspace */}
      <section id="demo" className="max-w-6xl mx-auto px-8 py-20">
        <h2 className="text-4xl font-bold text-center">✨ Try JanMitra AI</h2>
        <p className="text-center text-gray-600 mt-3 mb-10">
          Describe a constituency development issue.
        </p>

        <div className="bg-white rounded-2xl shadow-xl p-8">
          <textarea
            rows={6}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Example: Our village has no drinking water supply..."
            className="w-full border rounded-xl p-4 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
          />

          <div className="flex flex-wrap gap-4 mt-6">
            <button
              onClick={handleAnalyze}
              disabled={loading}
              className="bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white px-8 py-4 rounded-xl font-medium transition"
            >
              {loading ? "Analyzing & Saving..." : "Analyze with Gemini AI"}
            </button>

            <VoiceInput
              onTranscript={(text) => setDescription(text)}
            />
            
            <button className="border border-gray-200 hover:bg-gray-50 rounded-xl px-6 py-4 flex items-center gap-2 transition">
              🖼 Upload Image
            </button>
          </div>
        </div>

        {/* AI Analysis Card Container */}
        {result && (
          <div className="bg-white rounded-2xl shadow-xl mt-10 p-8 border border-blue-100">
            <h2 className="text-3xl font-bold mb-8 flex items-center gap-2">🤖 AI Analysis Summary</h2>
            <div className="grid md:grid-cols-2 gap-6">
              <Card title="📂 Category" value={result.category} />
              <Card title="🚨 Urgency" value={result.urgency} />
              <Card title="👥 Affected Population" value={result.affected_population} />
              <Card title="⭐ Priority Score" value={`${result.priority_score}/100`} />
            </div>
            <div className="bg-blue-50 border border-blue-100 rounded-xl p-6 mt-8">
              <h3 className="text-xl font-bold mb-3 text-blue-900">💡 Recommendation</h3>
              <p className="text-blue-800 leading-relaxed">{result.recommendation}</p>
            </div>
          </div>
        )}
      </section>

      {/* Aggregate Analytical Trackers */}
      <Analytics />

      {/* MP Administrative Planning Terminal */}
      <MPDashboard />

      {/* Geospatial Map Segment */}
      <section className="max-w-6xl mx-auto py-20 px-8">
        <h2 className="text-4xl font-bold text-center mb-8">🗺 Constituency Map</h2>
        <div className="bg-gray-100 border-2 border-dashed border-gray-200 h-96 rounded-2xl flex items-center justify-center text-gray-400 font-medium">
          Google Maps Integration (Next Step)
        </div>
      </section>
    </main>
  );
}

function Card({ title, value }: { title: string; value: any }) {
  return (
    <div className="bg-gray-50 border border-gray-100 rounded-xl p-5">
      <h3 className="font-semibold text-gray-400 text-xs uppercase tracking-wider mb-2">{title}</h3>
      <p className="text-xl font-bold text-gray-800">{value || "N/A"}</p>
    </div>
  );
}
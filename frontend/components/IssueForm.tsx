"use client";

import { useState } from "react";
import { analyzeIssue } from "../lib/api";
import AIResult from "./AIResult";

export default function IssueForm() {
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);

  const handleAnalyze = async () => {
    if (!description.trim()) {
      alert("Please describe the issue.");
      return;
    }

    setLoading(true);

    try {
      const data = await analyzeIssue(description);
      setResult(data);
    } catch (err) {
      console.error(err);
      alert("Unable to connect to backend.");
    }

    setLoading(false);
  };

  return (
    <section
      id="demo"
      className="py-20 bg-gray-50"
    >
      <div className="max-w-5xl mx-auto px-8">

        <h2 className="text-4xl font-bold text-center">
          ✨ Try JanMitra AI
        </h2>

        <p className="text-center text-gray-600 mt-3 mb-10">
          Describe a development issue and let Gemini AI analyze it.
        </p>

        <div className="bg-white rounded-2xl shadow-lg p-8">

          <label className="font-semibold">
            Describe a Development Issue
          </label>

          <textarea
            rows={7}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Example: Our village has no drinking water supply for the last 15 days. Around 500 families are affected."
            className="w-full mt-3 border rounded-xl p-4"
          />

          <div className="flex flex-wrap gap-4 mt-6">

            <button
              disabled
              className="bg-gray-200 px-5 py-3 rounded-lg cursor-not-allowed"
            >
              🎤 Voice Input
              <br />
              <span className="text-xs">
                Coming Soon
              </span>
            </button>

            <button
              disabled
              className="bg-gray-200 px-5 py-3 rounded-lg cursor-not-allowed"
            >
              🖼 Upload Image
              <br />
              <span className="text-xs">
                Coming Soon
              </span>
            </button>

            <button
              onClick={handleAnalyze}
              className="ml-auto bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-xl"
            >
              {loading ? "Analyzing..." : "Analyze with Gemini AI"}
            </button>

          </div>

        </div>

        {result && (
          <AIResult result={result} />
        )}

      </div>
    </section>
  );
}
'use client';
import { useState } from "react";
export default function Home() {
  const [celestial_target, setCelestialTarget] = useState("");
  const [location, setLocation] = useState("");
  const [date_range, setDateRange] = useState("");
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);
  const accentColor = "hsl(205, 55%, 50%)";
  async function handleGenerate(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setOutput("");
    try {
      const res = await fetch("/api/generate", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ celestial_target, location, date_range }) });
      const data = await res.json();
      setOutput(data.result || data.error || "No response");
    } catch (e: any) { setOutput("Error: " + e.message); }
    setLoading(false);
  }
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-gray-950 to-gray-900 text-white flex flex-col">
      <div className="flex-1 flex flex-col items-center justify-center px-6 py-16">
        <div className="w-full max-w-2xl">
          <h1 className="text-3xl font-bold mb-2">AI Telescope Observation Planner</h1>
          <p className="text-gray-400 mb-8">Plan astronomical observations with optimal timing, positioning, and equipment recommendations.</p>
          <form onSubmit={handleGenerate} className="space-y-4">
            <div>
              <label className="block text-sm text-gray-400 mb-1">Celestial Target</label>
              <input value={celestial_target} onChange={e => setCelestialTarget(e.target.value)} className="w-full bg-gray-800 border border-gray-700 rounded-lg p-3 text-white placeholder-gray-500 focus:outline-none focus:border-sky-400" placeholder="e.g., M31 (Andromeda Galaxy), NGC 7000, Saturn at opposition, Comet C/2023 A3" />
            </div>
            <div>
              <label className="block text-sm text-gray-400 mb-1">Observer Location</label>
              <input value={location} onChange={e => setLocation(e.target.value)} className="w-full bg-gray-800 border border-gray-700 rounded-lg p-3 text-white placeholder-gray-500 focus:outline-none focus:border-sky-400" placeholder="e.g., latitude/longitude, city name, or observatory name" />
            </div>
            <div>
              <label className="block text-sm text-gray-400 mb-1">Observation Date / Date Range</label>
              <input value={date_range} onChange={e => setDateRange(e.target.value)} className="w-full bg-gray-800 border border-gray-700 rounded-lg p-3 text-white placeholder-gray-500 focus:outline-none focus:border-sky-400" placeholder="e.g., June 15-22 2026, next new moon weekend, opposition season" />
            </div>
            <button type="submit" disabled={loading} className="w-full py-3 rounded-lg font-semibold text-white transition-opacity disabled:opacity-50" style={{ backgroundColor: accentColor }}>
              {loading ? "Planning Observation..." : "Plan Observation"}
            </button>
          </form>
          {output && <div className="mt-6 p-4 bg-gray-800 border border-gray-700 rounded-lg"><pre className="whitespace-pre-wrap text-sm text-gray-200">{output}</pre></div>}
        </div>
      </div>
    </div>
  );
}
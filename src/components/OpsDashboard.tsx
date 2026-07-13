import React, { useState } from "react";
import { StadiumVenue, CrowdAnalysisResult } from "../types";
import { Activity, Users, Play, RefreshCw, ShieldCheck } from "lucide-react";
import { motion } from "motion/react";

interface OpsDashboardProps {
  venue: StadiumVenue;
}

export const OpsDashboard: React.FC<OpsDashboardProps> = ({ venue }) => {
  const [selectedScenario, setSelectedScenario] = useState("Halftime mass concourse movement and food concession congestion.");
  const [analysisResult, setAnalysisResult] = useState<CrowdAnalysisResult | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const runCrowdAnalysis = async () => {
    setIsAnalyzing(true);
    try {
      const res = await fetch("/api/ai/analyze-crowd", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          venueId: venue.id,
          scenario: selectedScenario,
        }),
      });
      const data = await res.json();
      setAnalysisResult(data);
    } catch (err) {
      console.error(err);
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-8 py-6 space-y-8 animate-fadeIn">
      {/* Ops Header Banner */}
      <div className="relative overflow-hidden bg-gradient-to-r from-slate-950 via-[#050816] to-slate-950 rounded-3xl p-6 sm:p-8 border border-emerald-500/20 shadow-[0_4px_30px_rgba(0,0,0,0.5)] flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/5 rounded-full blur-[80px] pointer-events-none"></div>
        <div className="absolute bottom-0 left-12 w-48 h-48 bg-cyan-500/5 rounded-full blur-[60px] pointer-events-none"></div>
        
        <div className="relative z-10">
          <span className="text-[10px] uppercase tracking-wider font-extrabold text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-3 py-1 rounded-full">
            FIFA 2026 Venue Command Center
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-white mt-3 font-sans tracking-tight">
            {venue.name} <span className="text-slate-400 font-medium">- Operations</span>
          </h2>
          <p className="text-slate-400 text-sm mt-1.5 max-w-xl">
            Real-time telemetry, crowd flow prediction, and AI decision support for organizers.
          </p>
        </div>
        <div className="relative z-10 flex gap-4">
          <div className="bg-slate-950/80 backdrop-blur px-4 py-3 rounded-2xl border border-cyan-500/15 shadow-sm text-center">
            <div className="text-[10px] text-slate-400 uppercase font-bold tracking-wider mb-0.5">Attendance</div>
            <div className="text-base font-black text-white font-mono">{venue.attendance.toLocaleString()}</div>
          </div>
          <div className="bg-slate-950/80 backdrop-blur px-4 py-3 rounded-2xl border border-emerald-500/20 shadow-sm text-center">
            <div className="text-[10px] text-slate-400 uppercase font-bold tracking-wider mb-0.5">Solar Grid</div>
            <div className="text-base font-black text-emerald-400 font-mono">{venue.solarOutputMW}</div>
          </div>
        </div>
      </div>

      {/* Grid: Zone Telemetry & AI Flow Simulator */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Zone Telemetry */}
        <div className="glass-panel rounded-3xl p-6 sm:p-8 shadow-2xl space-y-6 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-32 h-32 bg-emerald-500/5 rounded-full blur-[40px] pointer-events-none"></div>
          <div className="flex items-center justify-between flex-wrap gap-2">
            <h3 className="font-bold text-white text-base flex items-center gap-2">
              <Activity className="w-5 h-5 text-emerald-400" />
              Live Zone Telemetry & Congestion Monitoring
            </h3>
            <span className="text-[10px] bg-emerald-500/10 text-emerald-300 px-3 py-1 rounded-full font-bold border border-emerald-500/20 uppercase tracking-wider">
              Live Feed Active
            </span>
          </div>

          <div className="space-y-4">
            {venue.zones.map((zone, idx) => (
              <motion.div 
                key={zone.id}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: idx * 0.04 }}
                className="p-4 rounded-2xl bg-slate-950/40 border border-cyan-500/5 hover:border-cyan-500/15 hover:bg-slate-900/20 transition-all flex items-center justify-between group"
              >
                <div>
                  <h4 className="font-bold text-slate-100 group-hover:text-cyan-300 transition-colors text-sm">{zone.name}</h4>
                  <p className="text-xs text-slate-400 mt-0.5">Wait Time: <span className="font-semibold text-white font-mono">{zone.waitTimeMinutes} mins</span></p>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-xs text-slate-300 font-mono bg-slate-950/80 px-2 py-0.5 rounded-lg border border-cyan-500/10">Density: {zone.density}</span>
                  <span
                    className={`text-[10px] px-3 py-1 rounded-full font-bold uppercase tracking-wider border ${
                      zone.status === "Congested" || zone.status === "Peak Queue"
                        ? "bg-rose-500/15 border-rose-500/25 text-rose-300"
                        : zone.status === "Busy"
                        ? "bg-amber-500/15 border-amber-500/25 text-amber-300"
                        : "bg-emerald-500/15 border-emerald-500/25 text-emerald-300"
                    }`}
                  >
                    {zone.status}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* AI Crowd Flow Simulation */}
        <div className="glass-panel rounded-3xl p-6 sm:p-8 shadow-2xl space-y-6 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/5 rounded-full blur-[40px] pointer-events-none"></div>
          <div className="flex items-center gap-2">
            <Users className="w-5 h-5 text-cyan-400" />
            <h3 className="font-bold text-white text-base tracking-tight">AI Crowd Flow & Mitigation Simulator</h3>
          </div>
          <p className="text-xs text-slate-400">
            Select or type a matchday scenario to simulate AI-powered crowd dispersal and risk assessment.
          </p>

          <div className="space-y-4">
            <select
              value={selectedScenario}
              onChange={(e) => setSelectedScenario(e.target.value)}
              className="w-full bg-slate-950/80 border border-cyan-500/15 text-slate-100 rounded-2xl px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-cyan-400 cursor-pointer"
            >
              <option value="Halftime mass concourse movement and food concession congestion." className="bg-[#050816] text-slate-200">
                Halftime mass concourse movement & food congestion
              </option>
              <option value="Post-match sudden heavy rain causing mass surge into main metro transit station." className="bg-[#050816] text-slate-200">
                Post-match sudden heavy rain & metro surge
              </option>
              <option value="VIP security corridor rerouting due to unexpected motorcade arrival." className="bg-[#050816] text-slate-200">
                VIP security corridor rerouting
              </option>
            </select>
            <button
              onClick={runCrowdAnalysis}
              disabled={isAnalyzing}
              className="w-full bg-gradient-to-r from-emerald-600 to-teal-500 text-white font-bold py-3.5 rounded-2xl text-sm transition-all flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(16,185,129,0.3)] hover:brightness-110 active:scale-95 disabled:opacity-50 cursor-pointer"
            >
              {isAnalyzing ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin" />
                  <span>Analyzing Telemetry...</span>
                </>
              ) : (
                <>
                  <Play className="w-4 h-4" />
                  <span>Run AI Simulation</span>
                </>
              )}
            </button>
          </div>

          {/* Analysis Result Box */}
          {analysisResult && (
            <div className="p-5 rounded-2xl bg-gradient-to-br from-[#060c21] to-slate-950 border border-cyan-500/20 shadow-2xl space-y-4 animate-fadeIn">
              <div className="flex items-center justify-between flex-wrap gap-2">
                <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400">Simulation Output</span>
                <span
                  className={`text-[10px] px-3 py-1 rounded-full font-extrabold uppercase tracking-wider border ${
                    analysisResult.riskLevel === "Critical" || analysisResult.riskLevel === "High"
                      ? "bg-rose-500/15 border-rose-500/25 text-rose-300 animate-pulse"
                      : "bg-emerald-500/15 border-emerald-500/25 text-emerald-300"
                  }`}
                >
                  Risk Level: {analysisResult.riskLevel}
                </span>
              </div>

              <div>
                <h5 className="text-xs font-bold text-slate-200 mb-1.5 uppercase tracking-wide">Identified Bottlenecks:</h5>
                <ul className="list-disc list-inside text-xs text-slate-300 space-y-1">
                  {analysisResult.bottlenecks?.map((b, i) => (
                    <li key={i} className="marker:text-rose-400">{b}</li>
                  ))}
                </ul>
              </div>

              <div>
                <h5 className="text-xs font-bold text-slate-200 mb-1.5 uppercase tracking-wide">Actionable Recommendations:</h5>
                <ul className="list-disc list-inside text-xs text-slate-300 space-y-1">
                  {analysisResult.recommendations?.map((r, i) => (
                    <li key={i} className="marker:text-cyan-400">{r}</li>
                  ))}
                </ul>
              </div>

              <div className="p-3.5 bg-slate-950/80 rounded-xl border border-cyan-500/10 text-xs text-slate-300 leading-relaxed">
                <span className="font-extrabold text-cyan-400 uppercase tracking-wide mr-1.5">AI Flow Prediction:</span>
                {analysisResult.aiSimulatedFlowPrediction}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

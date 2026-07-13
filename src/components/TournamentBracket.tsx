import React, { useState } from "react";
import { StadiumVenue } from "../types";
import { Trophy, Calendar, MapPin, Globe, Award, Sparkles, ChevronRight } from "lucide-react";
import { motion } from "motion/react";

interface TournamentBracketProps {
  venue: StadiumVenue;
}

export const TournamentBracket: React.FC<TournamentBracketProps> = ({ venue }) => {
  const [selectedRound, setSelectedRound] = useState<"groups" | "round16" | "quarter" | "semi" | "final">("groups");

  const matches = [
    { id: 1, stage: "Group Stage", date: "June 14, 2026", teams: "Brazil vs. France", venue: "MetLife Stadium, NY/NJ", status: "Upcoming", score: "— : —" },
    { id: 2, stage: "Group Stage", date: "June 17, 2026", teams: "Argentina vs. Germany", venue: "SoFi Stadium, Los Angeles", status: "Upcoming", score: "— : —" },
    { id: 3, stage: "Group Stage", date: "June 20, 2026", teams: "England vs. Spain", venue: "AT&T Stadium, Dallas", status: "Upcoming", score: "— : —" },
    { id: 4, stage: "Round of 32", date: "June 28, 2026", teams: "Winner Group A vs. 3rd Place C", venue: "Mercedes-Benz Stadium, Atlanta", status: "Scheduled", score: "— : —" },
    { id: 5, stage: "Round of 16", date: "July 4, 2026", teams: "Winner Match 73 vs. Winner Match 74", venue: "MetLife Stadium, NY/NJ", status: "Scheduled", score: "— : —" },
    { id: 6, stage: "Quarter-Final", date: "July 10, 2026", teams: "Winner Match 89 vs. Winner Match 90", venue: "Gillette Stadium, Boston", status: "Scheduled", score: "— : —" },
    { id: 7, stage: "Semi-Final", date: "July 14, 2026", teams: "Winner QF1 vs. Winner QF2", venue: "AT&T Stadium, Dallas", status: "Scheduled", score: "— : —" },
    { id: 8, stage: "FIFA World Cup Final", date: "July 19, 2026", teams: "Winner SF1 vs. Winner SF2", venue: "MetLife Stadium, NY/NJ", status: "Grand Finale", score: "— : —" },
  ];

  const filteredMatches = selectedRound === "groups" 
    ? matches.filter(m => m.stage === "Group Stage")
    : selectedRound === "round16"
    ? matches.filter(m => m.stage.includes("Round"))
    : selectedRound === "quarter"
    ? matches.filter(m => m.stage.includes("Quarter"))
    : selectedRound === "semi"
    ? matches.filter(m => m.stage.includes("Semi"))
    : matches.filter(m => m.stage.includes("Final"));

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-8 py-6 space-y-8 animate-fadeIn">
      {/* Banner */}
      <div className="relative overflow-hidden bg-gradient-to-r from-slate-950 via-[#0d172e] to-slate-950 rounded-3xl p-6 sm:p-8 border border-blue-500/20 shadow-[0_4px_30px_rgba(0,0,0,0.5)] flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/5 rounded-full blur-[80px] pointer-events-none"></div>
        <div className="absolute bottom-0 left-12 w-48 h-48 bg-cyan-500/5 rounded-full blur-[60px] pointer-events-none"></div>

        <div className="relative z-10">
          <span className="text-[10px] uppercase tracking-wider font-extrabold text-blue-400 bg-blue-500/10 border border-blue-500/20 px-3 py-1 rounded-full">
            FIFA World Cup 2026 Official Tournament Schedule
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-white mt-3 font-sans tracking-tight">
            Match Bracket & Fixtures
          </h2>
          <p className="text-slate-400 text-sm mt-1.5 max-w-xl">
            Explore 104 matches across 16 host cities in USA, Canada, and Mexico leading to the July 19 final at MetLife Stadium.
          </p>
        </div>
        <div className="relative z-10 bg-blue-500/10 backdrop-blur px-5 py-4 rounded-2xl border border-blue-500/25 shadow-sm flex items-center gap-3">
          <Trophy className="w-8 h-8 text-blue-400 shrink-0" />
          <div>
            <div className="text-[10px] text-slate-400 uppercase font-bold tracking-wider mb-0.5">Tournament Stage</div>
            <div className="text-sm font-black text-white">48 Teams • 3 Host Nations</div>
          </div>
        </div>
      </div>

      {/* Stage Tabs */}
      <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-none">
        <button
          onClick={() => setSelectedRound("groups")}
          className={`px-4 py-2.5 rounded-2xl text-xs font-bold uppercase tracking-wider transition-all shrink-0 cursor-pointer ${
            selectedRound === "groups" 
              ? "bg-cyan-500 text-slate-950 shadow-[0_0_15px_rgba(6,182,212,0.45)]" 
              : "bg-slate-950/40 text-slate-300 border border-cyan-500/10 hover:bg-slate-900/60"
          }`}
        >
          Group Stage
        </button>
        <button
          onClick={() => setSelectedRound("round16")}
          className={`px-4 py-2.5 rounded-2xl text-xs font-bold uppercase tracking-wider transition-all shrink-0 cursor-pointer ${
            selectedRound === "round16" 
              ? "bg-cyan-500 text-slate-950 shadow-[0_0_15px_rgba(6,182,212,0.45)]" 
              : "bg-slate-950/40 text-slate-300 border border-cyan-500/10 hover:bg-slate-900/60"
          }`}
        >
          Round of 32 & 16
        </button>
        <button
          onClick={() => setSelectedRound("quarter")}
          className={`px-4 py-2.5 rounded-2xl text-xs font-bold uppercase tracking-wider transition-all shrink-0 cursor-pointer ${
            selectedRound === "quarter" 
              ? "bg-cyan-500 text-slate-950 shadow-[0_0_15px_rgba(6,182,212,0.45)]" 
              : "bg-slate-950/40 text-slate-300 border border-cyan-500/10 hover:bg-slate-900/60"
          }`}
        >
          Quarter-Finals
        </button>
        <button
          onClick={() => setSelectedRound("semi")}
          className={`px-4 py-2.5 rounded-2xl text-xs font-bold uppercase tracking-wider transition-all shrink-0 cursor-pointer ${
            selectedRound === "semi" 
              ? "bg-cyan-500 text-slate-950 shadow-[0_0_15px_rgba(6,182,212,0.45)]" 
              : "bg-slate-950/40 text-slate-300 border border-cyan-500/10 hover:bg-slate-900/60"
          }`}
        >
          Semi-Finals
        </button>
        <button
          onClick={() => setSelectedRound("final")}
          className={`px-4 py-2.5 rounded-2xl text-xs font-bold uppercase tracking-wider transition-all shrink-0 cursor-pointer ${
            selectedRound === "final" 
              ? "bg-cyan-500 text-slate-950 shadow-[0_0_15px_rgba(6,182,212,0.45)]" 
              : "bg-slate-950/40 text-slate-300 border border-cyan-500/10 hover:bg-slate-900/60"
          }`}
        >
          Final Match
        </button>
      </div>

      {/* Matches List */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredMatches.map((m) => (
          <div key={m.id} className="glass-panel rounded-3xl p-6 shadow-2xl hover:border-cyan-500/25 transition-all space-y-4 group relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/5 rounded-full blur-[40px] pointer-events-none"></div>
            <div className="flex justify-between items-center relative z-10">
              <span className="text-[10px] font-extrabold text-cyan-400 bg-cyan-500/10 border border-cyan-500/20 px-3 py-1 rounded-full uppercase tracking-wider">
                {m.stage}
              </span>
              <span className="text-xs text-slate-400 font-semibold flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5 text-cyan-500/70" />
                {m.date}
              </span>
            </div>

            <div className="text-center py-4 bg-slate-950/65 rounded-2xl border border-cyan-500/10 space-y-1 relative z-10 shadow-inner">
              <div className="text-base font-black text-white tracking-tight group-hover:text-cyan-300 transition-colors">{m.teams}</div>
              <div className="text-xs font-mono font-black text-rose-500 tracking-widest">{m.score}</div>
            </div>

            <div className="flex justify-between items-center text-xs text-slate-400 pt-1.5 border-t border-cyan-500/10 relative z-10">
              <span className="flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-cyan-500/70" />
                {m.venue}
              </span>
              <span className="font-bold text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-1 rounded-lg uppercase text-[10px] tracking-wider">
                {m.status}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

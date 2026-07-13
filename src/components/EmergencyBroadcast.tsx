import React, { useState } from "react";
import { StadiumVenue } from "../types";
import { Megaphone, AlertTriangle, ShieldAlert, Radio, Send, CheckCircle2, BellRing, Volume2 } from "lucide-react";
import { motion } from "motion/react";

interface EmergencyBroadcastProps {
  venue: StadiumVenue;
}

export const EmergencyBroadcast: React.FC<EmergencyBroadcastProps> = ({ venue }) => {
  const [broadcastMessage, setBroadcastMessage] = useState("");
  const [targetZone, setTargetZone] = useState("All Zones");
  const [alertType, setAlertType] = useState<"info" | "warning" | "emergency">("info");
  const [activeBroadcasts, setActiveBroadcasts] = useState([
    { id: "1", text: "Gate 3 experiencing high density queue. Please direct fans to Gate 4 North Concourse.", zone: "Gate 3", type: "warning", time: "2 mins ago" },
    { id: "2", text: "Weather Advisory: Light breeze expected at kickoff. All roof panels fully secured.", zone: "All Zones", type: "info", time: "15 mins ago" },
  ]);
  const [sentSuccess, setSentSuccess] = useState(false);

  const handleSendBroadcast = (e: React.FormEvent) => {
    e.preventDefault();
    if (!broadcastMessage.trim()) return;

    const newBroadcast = {
      id: Date.now().toString(),
      text: broadcastMessage,
      zone: targetZone,
      type: alertType,
      time: "Just now",
    };

    setActiveBroadcasts([newBroadcast, ...activeBroadcasts]);
    setBroadcastMessage("");
    setSentSuccess(true);
    setTimeout(() => setSentSuccess(false), 4000);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-8 py-6 space-y-8 animate-fadeIn">
      {/* Banner */}
      <div className="relative overflow-hidden bg-gradient-to-r from-slate-950 via-[#270c14] to-slate-950 rounded-3xl p-6 sm:p-8 border border-rose-500/20 shadow-[0_4px_30px_rgba(0,0,0,0.5)] flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div className="absolute top-0 right-0 w-64 h-64 bg-rose-500/5 rounded-full blur-[80px] pointer-events-none"></div>
        <div className="absolute bottom-0 left-12 w-48 h-48 bg-amber-500/5 rounded-full blur-[60px] pointer-events-none"></div>

        <div className="relative z-10">
          <span className="text-[10px] uppercase tracking-wider font-extrabold text-rose-400 bg-rose-500/10 border border-rose-500/20 px-3 py-1 rounded-full">
            FIFA 2026 Emergency & PA Broadcast Center
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-white mt-3 font-sans tracking-tight">
            Safety & Emergency Broadcasts
          </h2>
          <p className="text-slate-400 text-sm mt-1.5 max-w-xl">
            Instant public address broadcast, stadium-wide LED screen tickers, and multi-agency radio dispatch.
          </p>
        </div>
        <div className="relative z-10 bg-[#310f17] backdrop-blur-md px-5 py-4 rounded-2xl border border-rose-500/25 shadow-sm flex items-center gap-3">
          <ShieldAlert className="w-8 h-8 text-rose-400 shrink-0" />
          <div>
            <div className="text-[10px] text-rose-300 uppercase font-bold tracking-wider mb-0.5">System Status</div>
            <div className="text-sm font-black text-emerald-400 flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
              PA CHANNELS LIVE
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Broadcast Sender Form */}
        <div className="lg:col-span-1 glass-panel rounded-3xl p-6 sm:p-8 shadow-2xl space-y-6 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-32 h-32 bg-rose-500/5 rounded-full blur-[40px] pointer-events-none"></div>
          <div className="flex items-center gap-3 relative z-10">
            <div className="w-10 h-10 rounded-2xl bg-rose-500/10 border border-rose-500/20 flex items-center justify-center">
              <Megaphone className="w-5 h-5 text-rose-400" />
            </div>
            <div>
              <h3 className="font-bold text-white text-base tracking-tight">New PA Broadcast</h3>
              <p className="text-xs text-slate-400">Push to stadium screens & radios</p>
            </div>
          </div>

          <form onSubmit={handleSendBroadcast} className="space-y-4 relative z-10">
            <div>
              <label className="block text-[10px] uppercase font-extrabold tracking-wider text-slate-400 mb-2">Alert Level</label>
              <div className="grid grid-cols-3 gap-2">
                <button
                  type="button"
                  onClick={() => setAlertType("info")}
                  className={`py-2 rounded-xl text-xs font-bold uppercase transition-all cursor-pointer border ${
                    alertType === "info" 
                      ? "bg-cyan-500 text-slate-950 border-cyan-400 shadow-[0_0_15px_rgba(6,182,212,0.45)]" 
                      : "bg-slate-950/40 text-slate-300 border-cyan-500/10 hover:bg-slate-900/60"
                  }`}
                >
                  Info
                </button>
                <button
                  type="button"
                  onClick={() => setAlertType("warning")}
                  className={`py-2 rounded-xl text-xs font-bold uppercase transition-all cursor-pointer border ${
                    alertType === "warning" 
                      ? "bg-amber-500 text-slate-950 border-amber-400 shadow-[0_0_15px_rgba(245,158,11,0.45)]" 
                      : "bg-slate-950/40 text-slate-300 border-cyan-500/10 hover:bg-slate-900/60"
                  }`}
                >
                  Advisory
                </button>
                <button
                  type="button"
                  onClick={() => setAlertType("emergency")}
                  className={`py-2 rounded-xl text-xs font-bold uppercase transition-all cursor-pointer border ${
                    alertType === "emergency" 
                      ? "bg-rose-500 text-white border-rose-400 shadow-[0_0_15px_rgba(244,63,94,0.45)]" 
                      : "bg-slate-950/40 text-slate-300 border-cyan-500/10 hover:bg-slate-900/60"
                  }`}
                >
                  Urgent
                </button>
              </div>
            </div>

            <div>
              <label className="block text-[10px] uppercase font-extrabold tracking-wider text-slate-400 mb-2">Target Zone</label>
              <select
                value={targetZone}
                onChange={(e) => setTargetZone(e.target.value)}
                className="w-full bg-slate-950/60 border border-cyan-500/10 rounded-2xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-rose-400 cursor-pointer"
              >
                <option value="All Zones">Stadium-Wide (All Zones)</option>
                <option value="Gate 1">Gate 1 & South Plaza</option>
                <option value="Gate 3">Gate 3 & West Concourse</option>
                <option value="North Tribunes">North Tribunes Upper Tier</option>
                <option value="VIP Suites">VIP & Executive Suites</option>
              </select>
            </div>

            <div>
              <label className="block text-[10px] uppercase font-extrabold tracking-wider text-slate-400 mb-2">Announcement Text</label>
              <textarea
                value={broadcastMessage}
                onChange={(e) => setBroadcastMessage(e.target.value)}
                placeholder="Type official stadium announcement..."
                rows={3}
                className="w-full bg-slate-950/60 border border-cyan-500/10 rounded-2xl p-3 text-xs text-white focus:outline-none focus:border-rose-400 placeholder-slate-500"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-rose-500 hover:bg-rose-600 text-white py-3 rounded-2xl text-xs font-bold uppercase tracking-wider transition-all shadow-[0_0_15px_rgba(244,63,94,0.3)] flex items-center justify-center gap-2 cursor-pointer"
            >
              <Send className="w-4 h-4" />
              <span>Broadcast Announcement</span>
            </button>

            {sentSuccess && (
              <div className="p-3 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 text-xs flex items-center gap-2 animate-fadeIn">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Broadcast successfully transmitted to venue PA & screens!</span>
              </div>
            )}
          </form>
        </div>

        {/* Active Broadcast Ticker & Log */}
        <div className="lg:col-span-2 space-y-6">
          <div className="glass-panel rounded-3xl p-6 sm:p-8 shadow-2xl space-y-6 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-rose-500/5 rounded-full blur-[40px] pointer-events-none"></div>
            <div className="flex items-center gap-3 relative z-10">
              <div className="w-10 h-10 rounded-2xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center">
                <Radio className="w-5 h-5 text-amber-400" />
              </div>
              <div>
                <h3 className="font-bold text-white text-base tracking-tight">Active Broadcast History</h3>
                <p className="text-xs text-slate-400">Real-time log of announcements broadcasted across {venue.name}</p>
              </div>
            </div>

            <div className="space-y-4 relative z-10">
              {activeBroadcasts.map((item) => (
                <div 
                  key={item.id} 
                  className={`p-4 rounded-2xl border flex items-start gap-4 transition-all duration-300 hover:scale-[1.01] ${
                    item.type === "emergency" 
                      ? "bg-rose-500/10 border-rose-500/20 text-rose-300 shadow-[inset_0_0_15px_rgba(244,63,94,0.05)]" 
                      : item.type === "warning"
                      ? "bg-amber-500/10 border-amber-500/20 text-amber-300 shadow-[inset_0_0_15px_rgba(245,158,11,0.05)]"
                      : "bg-cyan-500/10 border-cyan-500/20 text-cyan-300 shadow-[inset_0_0_15px_rgba(6,182,212,0.05)]"
                  }`}
                >
                  <div className="mt-0.5">
                    {item.type === "emergency" ? (
                      <AlertTriangle className="w-5 h-5 text-rose-400 shrink-0 animate-bounce" />
                    ) : item.type === "warning" ? (
                      <BellRing className="w-5 h-5 text-amber-400 shrink-0" />
                    ) : (
                      <Volume2 className="w-5 h-5 text-cyan-400 shrink-0" />
                    )}
                  </div>
                  <div className="flex-1 space-y-2">
                    <div className="flex items-center justify-between flex-wrap gap-2">
                      <span className="text-[9px] font-extrabold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-slate-950/80 text-white border border-cyan-500/10">
                        {item.zone}
                      </span>
                      <span className="text-[10px] opacity-75 font-mono">{item.time}</span>
                    </div>
                    <p className="text-sm font-semibold">{item.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

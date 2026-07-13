import React, { useState } from "react";
import { StadiumVenue } from "../types";
import { Crown, QrCode, ShieldAlert, Sparkles, CheckCircle2, Utensils, Car, Key, Award } from "lucide-react";
import { motion } from "motion/react";

interface VipSuitePassProps {
  venue: StadiumVenue;
}

export const VipSuitePass: React.FC<VipSuitePassProps> = ({ venue }) => {
  const [guestName, setGuestName] = useState("Eleanor Vance");
  const [suiteNumber, setSuiteNumber] = useState("Executive Suite 402");
  const [conciergeRequested, setConciergeRequested] = useState(false);
  const [parkingCode, setParkingCode] = useState("VIP-LOT-A-72");
  const [serviceNote, setServiceNote] = useState("");

  const handleRequestService = (e: React.FormEvent) => {
    e.preventDefault();
    if (!serviceNote.trim()) return;
    setConciergeRequested(true);
    setTimeout(() => {
      setConciergeRequested(false);
      setServiceNote("");
    }, 4000);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-8 py-6 space-y-8 animate-fadeIn">
      {/* Banner */}
      <div className="relative overflow-hidden bg-gradient-to-r from-slate-950 via-[#1e1503] to-slate-950 rounded-3xl p-6 sm:p-8 border border-amber-500/20 shadow-[0_4px_30px_rgba(0,0,0,0.5)] flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div className="absolute top-0 right-0 w-64 h-64 bg-amber-500/5 rounded-full blur-[80px] pointer-events-none"></div>
        <div className="absolute bottom-0 left-12 w-48 h-48 bg-purple-500/5 rounded-full blur-[60px] pointer-events-none"></div>

        <div className="relative z-10">
          <span className="text-[10px] uppercase tracking-wider font-extrabold text-amber-400 bg-amber-500/10 border border-amber-500/20 px-3 py-1 rounded-full">
            FIFA 2026 Executive & VIP Lounge
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-white mt-3 font-sans tracking-tight">
            VIP Hospitality & Suite Pass
          </h2>
          <p className="text-slate-400 text-sm mt-1.5 max-w-xl">
            Fast-track gate access, private suite concierge, and priority valet parking for FIFA delegates and VIP guests.
          </p>
        </div>
        <div className="relative z-10 bg-amber-500/10 backdrop-blur-md px-5 py-4 rounded-2xl border border-amber-500/25 shadow-sm flex items-center gap-3">
          <Crown className="w-8 h-8 text-amber-400 shrink-0" />
          <div>
            <div className="text-[10px] text-amber-400 uppercase font-bold tracking-wider mb-0.5">Access Level</div>
            <div className="text-sm font-black text-white">FIFA Tier 1 VIP Pass</div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* VIP Digital Badge / Pass Card */}
        <div className="lg:col-span-1 bg-gradient-to-br from-[#120f06] via-slate-950 to-[#221808] text-white rounded-3xl p-6 sm:p-8 shadow-2xl border border-amber-500/20 flex flex-col justify-between space-y-6 relative overflow-hidden">
          <div className="absolute -right-12 -top-12 w-40 h-40 bg-amber-500/10 rounded-full blur-2xl pointer-events-none"></div>
          
          <div className="flex justify-between items-start relative z-10">
            <div>
              <span className="text-[10px] uppercase tracking-widest font-extrabold text-amber-400 bg-amber-950/80 px-2.5 py-1 rounded-full border border-amber-500/30">
                Official Credential
              </span>
              <h3 className="text-xl font-black font-sans mt-3 text-white tracking-tight">FIFA WORLD CUP 2026</h3>
              <p className="text-xs text-slate-400">{venue.match}</p>
            </div>
            <Award className="w-7 h-7 text-amber-400 shrink-0" />
          </div>

          <div className="bg-slate-950/60 backdrop-blur rounded-2xl p-5 border border-amber-500/10 text-center space-y-3 relative z-10">
            <div className="w-32 h-32 mx-auto bg-white p-3 rounded-2xl shadow-[0_0_20px_rgba(245,158,11,0.2)] flex items-center justify-center">
              <QrCode className="w-full h-full text-slate-950" />
            </div>
            <div className="text-[10px] text-amber-300 font-mono tracking-widest font-bold">SECURE-VIP-TOKEN-9942</div>
          </div>

          <div className="space-y-3 border-t border-amber-500/10 pt-4 relative z-10">
            <div className="space-y-1">
              <label className="text-[9px] uppercase font-extrabold tracking-wider text-slate-400">Delegate Name:</label>
              <input 
                type="text" 
                value={guestName} 
                onChange={(e) => setGuestName(e.target.value)}
                className="bg-slate-900/60 border border-amber-500/10 rounded-xl px-3 py-1.5 font-bold text-white focus:outline-none focus:border-amber-500/30 w-full text-xs font-mono"
              />
            </div>
            <div className="flex justify-between text-xs">
              <span className="text-slate-400">Suite Allocation:</span>
              <span className="font-bold text-amber-300 font-mono">{suiteNumber}</span>
            </div>
            <div className="flex justify-between text-xs">
              <span className="text-slate-400">Valet Bay:</span>
              <span className="font-bold text-emerald-400 font-mono">{parkingCode}</span>
            </div>
          </div>
        </div>

        {/* Suite Concierge & Amenities */}
        <div className="lg:col-span-2 space-y-6">
          <div className="glass-panel rounded-3xl p-6 sm:p-8 shadow-2xl space-y-6 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/5 rounded-full blur-[40px] pointer-events-none"></div>
            <div className="flex items-center gap-3 relative z-10">
              <div className="w-10 h-10 rounded-2xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center">
                <Utensils className="w-5 h-5 text-amber-400" />
              </div>
              <div>
                <h3 className="font-bold text-white text-base tracking-tight">In-Suite Gastronomy & Beverage Service</h3>
                <p className="text-xs text-slate-400">Order gourmet dining or private sommelier wine pairing directly to your suite</p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 relative z-10">
              <button 
                onClick={() => setServiceNote("Requested Champagne & Canapés")}
                className="p-4 rounded-2xl bg-slate-950/40 hover:bg-amber-500/5 border border-cyan-500/5 hover:border-amber-500/30 text-left transition-all space-y-1 group cursor-pointer"
              >
                <div className="text-xs font-bold text-white group-hover:text-amber-300 transition-colors">Champagne & Caviar</div>
                <div className="text-[11px] text-slate-400">Vintage Brut & artisanal canapés</div>
              </button>
              <button 
                onClick={() => setServiceNote("Requested Premium Matchday Buffet")}
                className="p-4 rounded-2xl bg-slate-950/40 hover:bg-amber-500/5 border border-cyan-500/5 hover:border-amber-500/30 text-left transition-all space-y-1 group cursor-pointer"
              >
                <div className="text-xs font-bold text-white group-hover:text-amber-300 transition-colors">Executive Buffet</div>
                <div className="text-[11px] text-slate-400">Prime rib & local cheeses</div>
              </button>
              <button 
                onClick={() => setServiceNote("Requested Dedicated Host")}
                className="p-4 rounded-2xl bg-slate-950/40 hover:bg-amber-500/5 border border-cyan-500/5 hover:border-amber-500/30 text-left transition-all space-y-1 group cursor-pointer"
              >
                <div className="text-xs font-bold text-white group-hover:text-amber-300 transition-colors">Dedicated Host</div>
                <div className="text-[11px] text-slate-400">Personal concierge assistance</div>
              </button>
            </div>

            <form onSubmit={handleRequestService} className="space-y-4 pt-4 border-t border-amber-500/10 relative z-10">
              <div>
                <label className="block text-[10px] uppercase font-extrabold tracking-wider text-slate-400 mb-2">Custom Suite Request / Dietary Note</label>
                <div className="flex gap-3">
                  <input
                    type="text"
                    value={serviceNote}
                    onChange={(e) => setServiceNote(e.target.value)}
                    placeholder="e.g. Additional seating for 2 guests in Suite 402..."
                    className="flex-1 bg-slate-950/60 border border-cyan-500/10 rounded-2xl px-4 py-3 text-sm text-white focus:outline-none focus:border-amber-400 focus:bg-slate-900/60 placeholder-slate-500"
                  />
                  <button
                    type="submit"
                    className="bg-amber-500 hover:bg-amber-600 text-slate-950 px-6 py-3 rounded-2xl text-xs font-extrabold uppercase tracking-wider shadow-[0_0_15px_rgba(245,158,11,0.3)] transition-all shrink-0 cursor-pointer"
                  >
                    Send Request
                  </button>
                </div>
              </div>

              {conciergeRequested && (
                <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 text-xs flex items-center gap-3 animate-fadeIn">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                  <span>Success! Your suite concierge has received your request and is en route.</span>
                </div>
              )}
            </form>
          </div>

          {/* Valet & Fast Track Info */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="glass-panel rounded-3xl p-6 shadow-2xl space-y-3 relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-24 h-24 bg-amber-500/5 rounded-full blur-[30px] pointer-events-none"></div>
              <div className="flex items-center gap-2 text-white font-bold text-sm relative z-10">
                <Car className="w-4 h-4 text-amber-400" />
                <span className="group-hover:text-amber-300 transition-colors">Priority Valet Parking</span>
              </div>
              <p className="text-xs text-slate-400 leading-relaxed relative z-10">
                Your vehicle is pre-registered in Bay 72. Present your digital badge at Gate 1 VIP Expressway for seamless entry.
              </p>
            </div>
            <div className="glass-panel rounded-3xl p-6 shadow-2xl space-y-3 relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-24 h-24 bg-amber-500/5 rounded-full blur-[30px] pointer-events-none"></div>
              <div className="flex items-center gap-2 text-white font-bold text-sm relative z-10">
                <Key className="w-4 h-4 text-amber-400" />
                <span className="group-hover:text-amber-300 transition-colors">Private Elevator Keycard</span>
              </div>
              <p className="text-xs text-slate-400 leading-relaxed relative z-10">
                Tap your NFC-enabled badge at the South Tower elevators for direct access to the Skyboxes and Media Lounge.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

import React, { useState } from "react";
import { StadiumVenue } from "../types";
import { Languages, Sparkles } from "lucide-react";
import { motion } from "motion/react";

interface VolunteerAssistantProps {
  venue: StadiumVenue;
}

export const VolunteerAssistant: React.FC<VolunteerAssistantProps> = ({ venue }) => {
  const [phraseInput, setPhraseInput] = useState("Where is the nearest medical first aid station?");
  const [targetLang, setTargetLang] = useState("Spanish");
  const [translationResult, setTranslationResult] = useState<{
    translatedPhrase?: string;
    phonetic?: string;
    audioTip?: string;
  } | null>(null);
  const [isTranslating, setIsTranslating] = useState(false);

  const translatePhrase = async () => {
    if (!phraseInput.trim()) return;
    setIsTranslating(true);
    try {
      const res = await fetch("/api/ai/translate-phrase", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          phrase: phraseInput,
          targetLanguage: targetLang,
        }),
      });
      const data = await res.json();
      setTranslationResult(data);
    } catch (err) {
      console.error(err);
    } finally {
      setIsTranslating(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-8 py-6 space-y-8 animate-fadeIn">
      {/* Volunteer Banner */}
      <div className="relative overflow-hidden bg-gradient-to-r from-slate-950 via-[#0a0516] to-slate-950 rounded-3xl p-6 sm:p-8 border border-rose-500/15 shadow-[0_4px_30px_rgba(0,0,0,0.5)] flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div className="absolute top-0 right-0 w-64 h-64 bg-rose-500/5 rounded-full blur-[80px] pointer-events-none"></div>
        <div className="absolute bottom-0 left-12 w-48 h-48 bg-cyan-500/5 rounded-full blur-[60px] pointer-events-none"></div>

        <div className="relative z-10">
          <span className="text-[10px] uppercase tracking-wider font-extrabold text-rose-400 bg-rose-500/10 border border-rose-500/20 px-3 py-1 rounded-full">
            FIFA 2026 Volunteer Command
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-white mt-3 font-sans tracking-tight">
            {venue.name} <span className="text-slate-400 font-medium">- Volunteer Hub</span>
          </h2>
          <p className="text-slate-400 text-sm mt-1.5 max-w-xl">
            Multilingual phrase assistance and instant stadium support for tournament volunteers. Use the floating 3D AI Assistant in the bottom right for any further questions!
          </p>
        </div>
      </div>

      {/* Multilingual Phrase Assistant */}
      <div className="glass-panel rounded-3xl p-6 sm:p-8 shadow-2xl space-y-6 max-w-2xl mx-auto relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-rose-500/5 rounded-full blur-[40px] pointer-events-none"></div>
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-rose-600/20 to-pink-500/20 border border-rose-500/20 flex items-center justify-center">
            <Languages className="w-5 h-5 text-rose-400" />
          </div>
          <div>
            <h3 className="font-bold text-white text-base tracking-tight">Multilingual Fan Helper</h3>
            <p className="text-xs text-slate-400">Translate essential stadium phrases instantly for international fans</p>
          </div>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-300 uppercase tracking-wide mb-1.5">Common Phrase / Question</label>
            <input
              type="text"
              value={phraseInput}
              onChange={(e) => setPhraseInput(e.target.value)}
              className="w-full bg-slate-950/80 border border-rose-500/15 text-slate-100 rounded-2xl px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-rose-400 focus:border-rose-400"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-300 uppercase tracking-wide mb-1.5">Target Language</label>
            <select
              value={targetLang}
              onChange={(e) => setTargetLang(e.target.value)}
              className="w-full bg-slate-950/80 border border-rose-500/15 text-slate-100 rounded-2xl px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-rose-400 focus:border-rose-400 cursor-pointer"
            >
              <option value="Spanish" className="bg-[#050816] text-slate-200">Spanish (Español)</option>
              <option value="French" className="bg-[#050816] text-slate-200">French (Français)</option>
              <option value="Portuguese" className="bg-[#050816] text-slate-200">Portuguese (Português)</option>
              <option value="Mandarin Chinese" className="bg-[#050816] text-slate-200">Mandarin Chinese (中文)</option>
              <option value="Japanese" className="bg-[#050816] text-slate-200">Japanese (日本語)</option>
              <option value="Korean" className="bg-[#050816] text-slate-200">Korean (한국어)</option>
              <option value="German" className="bg-[#050816] text-slate-200">German (Deutsch)</option>
              <option value="Italian" className="bg-[#050816] text-slate-200">Italian (Italiano)</option>
              <option value="Arabic" className="bg-[#050816] text-slate-200">Arabic (العربية)</option>
              <option value="Hindi" className="bg-[#050816] text-slate-200">Hindi (हिन्दी)</option>
              <option value="Dutch" className="bg-[#050816] text-slate-200">Dutch (Nederlands)</option>
              <option value="Russian" className="bg-[#050816] text-slate-200">Russian (Русский)</option>
            </select>
          </div>

          <button
            onClick={translatePhrase}
            disabled={isTranslating}
            className="w-full bg-gradient-to-r from-rose-600 to-pink-500 text-white font-bold py-3.5 rounded-2xl text-sm transition-all flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(244,63,94,0.3)] hover:brightness-110 active:scale-95 disabled:opacity-50 cursor-pointer"
          >
            {isTranslating ? (
              <span>Translating with AI...</span>
            ) : (
              <>
                <Sparkles className="w-4 h-4" />
                <span>Translate Phrase</span>
              </>
            )}
          </button>
        </div>

        {/* Translation Result */}
        {translationResult && (
          <div className="p-5 rounded-2xl bg-gradient-to-br from-[#1c0a0f] to-slate-950 border border-rose-500/20 shadow-2xl space-y-3 animate-fadeIn">
            <div className="text-[10px] font-extrabold text-rose-400 uppercase tracking-wider">Translation Result ({targetLang})</div>
            <div className="text-xl font-black text-white font-sans">{translationResult.translatedPhrase}</div>
            <div className="text-xs text-slate-300">
              <span className="font-extrabold text-rose-300 uppercase tracking-wide mr-1.5">Phonetic:</span> {translationResult.phonetic}
            </div>
            <div className="text-xs text-slate-300">
              <span className="font-extrabold text-rose-300 uppercase tracking-wide mr-1.5">Context Tip:</span> {translationResult.audioTip}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

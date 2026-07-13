import React, { useState } from "react";
import { Sparkles, X, Download, Image as ImageIcon } from "lucide-react";
import { motion } from "motion/react";

interface AIGeneratorModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AIGeneratorModal: React.FC<AIGeneratorModalProps> = ({ isOpen, onClose }) => {
  const [prompt, setPrompt] = useState("Vibrant World Cup 2026 celebration banner with pastel stadium architecture and soccer ball floating above green pitch.");
  const [style, setStyle] = useState("Minimalist Pastel Art");
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleGenerate = async () => {
    setIsGenerating(true);
    setError(null);
    try {
      const res = await fetch("/api/ai/generate-banner", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt, style }),
      });
      const data = await res.json();
      if (data.imageUrl) {
        setImageUrl(data.imageUrl);
      } else {
        setError(data.error || "Failed to generate image.");
      }
    } catch (err: any) {
      console.error(err);
      setError(err.message || "Failed to generate image.");
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
      <div className="bg-slate-950/90 rounded-3xl max-w-xl w-full p-6 sm:p-8 shadow-2xl border border-purple-500/20 space-y-6 animate-fadeIn relative overflow-hidden">
        <div className="absolute top-0 right-0 w-48 h-48 bg-purple-500/10 rounded-full blur-[60px] pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-32 h-32 bg-rose-500/5 rounded-full blur-[40px] pointer-events-none"></div>

        <div className="flex items-center justify-between relative z-10">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-purple-400 animate-pulse" />
            </div>
            <div>
              <h3 className="font-bold text-white text-base tracking-tight">AI Studio Banner & Poster Generator</h3>
              <p className="text-xs text-slate-400">Powered by Gemini 3.1 Flash Image</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl hover:bg-slate-900 text-slate-400 hover:text-slate-200 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="space-y-4 relative z-10">
          <div>
            <label className="block text-[10px] uppercase font-extrabold tracking-wider text-slate-400 mb-2">Banner Description / Prompt</label>
            <textarea
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              rows={3}
              className="w-full bg-slate-900/60 border border-purple-500/10 rounded-2xl p-3 text-xs text-white focus:outline-none focus:border-purple-500 placeholder-slate-500"
            />
          </div>

          <div>
            <label className="block text-[10px] uppercase font-extrabold tracking-wider text-slate-400 mb-2">Visual Style</label>
            <select
              value={style}
              onChange={(e) => setStyle(e.target.value)}
              className="w-full bg-slate-900/60 border border-purple-500/10 rounded-2xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-purple-500 cursor-pointer"
            >
              <option value="Minimalist Pastel Art" className="bg-slate-950 text-white">Minimalist Pastel Art</option>
              <option value="Modern Stadium Vector Illustration" className="bg-slate-950 text-white">Modern Stadium Vector Illustration</option>
              <option value="Futuristic Neon Pastel Matchday Poster" className="bg-slate-950 text-white">Futuristic Neon Pastel Matchday Poster</option>
              <option value="Eco-Friendly Green Stadium Concept" className="bg-slate-950 text-white">Eco-Friendly Green Stadium Concept</option>
            </select>
          </div>

          <button
            onClick={handleGenerate}
            disabled={isGenerating}
            className="w-full bg-gradient-to-r from-purple-600 to-rose-600 hover:from-purple-500 hover:to-rose-500 text-white py-3.5 rounded-2xl text-xs font-bold uppercase tracking-wider transition-all shadow-[0_0_20px_rgba(168,85,247,0.35)] flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
          >
            {isGenerating ? (
              <>
                <Sparkles className="w-4 h-4 animate-spin" />
                <span>Generating AI Graphic (approx. 5s)...</span>
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4" />
                <span>Generate Graphic</span>
              </>
            )}
          </button>

          {error && <p className="text-xs text-rose-400 text-center font-semibold font-mono">{error}</p>}

          {imageUrl && (
            <div className="space-y-3 pt-2">
              <div className="rounded-2xl overflow-hidden border border-purple-500/15 shadow-sm bg-slate-950">
                <img src={imageUrl} alt="Generated AI Banner" className="w-full h-auto object-cover" />
              </div>
              <button
                onClick={() => {
                  if (!imageUrl) return;
                  const a = document.createElement('a');
                  a.href = imageUrl;
                  a.download = 'fifa2026_stadium_poster.svg';
                  document.body.appendChild(a);
                  a.click();
                  document.body.removeChild(a);
                }}
                className="w-full bg-slate-900 hover:bg-slate-800 border border-purple-500/10 text-slate-200 py-2.5 rounded-2xl text-xs font-bold uppercase tracking-wider transition-colors flex items-center justify-center gap-2 cursor-pointer"
              >
                <Download className="w-4 h-4" />
                <span>Download Generated Image</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

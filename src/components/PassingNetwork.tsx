import { useState } from "react";
import { Player } from "../types";

interface PassingNetworkProps {
  players: Player[];
}

export default function PassingNetwork({ players }: PassingNetworkProps) {
  const [selectedPlayerId, setSelectedPlayerId] = useState<string | null>("p7"); // Default Goretzka/Mac Allister

  // Filter out and locate standard players for illustration
  const getPlayerByNumber = (num: number) => {
    return players.find((p) => p.number === num);
  };

  const pAlisson = getPlayerByNumber(1);
  const pVirgil = getPlayerByNumber(4);
  const pIbou = getPlayerByNumber(5);
  const pGoretzka = getPlayerByNumber(8) || getPlayerByNumber(10) || getPlayerByNumber(6);
  const pSalah = getPlayerByNumber(11) || getPlayerByNumber(9);

  // Position ratios based on actual player locations OR default representations for aesthetics
  const getCoords = (p: Player | undefined, defaultPct: { x: number; y: number }) => {
    if (!p) return defaultPct;
    return { x: p.x, y: p.y };
  };

  const pos1 = getCoords(pAlisson, { x: 50, y: 80 });
  const pos4 = getCoords(pVirgil, { x: 30, y: 60 });
  const pos5 = getCoords(pIbou, { x: 70, y: 60 });
  const pos10 = getCoords(pGoretzka, { x: 50, y: 40 });
  const pos11 = getCoords(pSalah, { x: 50, y: 20 });

  // Connections
  // Coordinates are represented as text percentages
  const connections = [
    { from: pos1, to: pos4, weight: 4, opacity: 0.6, color: "#adc6ff" }, // Alisson -> Virgil (High)
    { from: pos1, to: pos5, weight: 3, opacity: 0.4, color: "#adc6ff" }, // Alisson -> Ibou (Mid)
    { from: pos4, to: pos10, weight: 2, opacity: 0.3, color: "rgba(255,255,255,0.4)" }, // Virgil -> Mid (Low)
    { from: pos5, to: pos10, weight: 5, opacity: 0.8, color: "#adc6ff" }, // Ibou -> Mid (Very High)
    { from: pos10, to: pos11, weight: 1, opacity: 0.5, color: "rgba(255,255,255,0.2)" }, // Mid -> Salah (Dotted/Low)
  ];

  const selectedPlayer = players.find((p) => p.id === selectedPlayerId) || players[6] || players[0];

  return (
    <section className="md:col-span-8 glass-panel rounded-xl overflow-hidden relative flex flex-col justify-between" id="passing-network-section">
      {/* Network Header */}
      <div className="p-6 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white">
        <div>
          <h3 className="font-label-caps text-xs text-on-surface-variant uppercase tracking-widest font-bold">Passing Network Visualization</h3>
          <p className="text-[10px] text-on-surface-variant font-mono mt-1">CLICK PLAYERS TO HIGHLIGHT CHANNELS</p>
        </div>
        <div className="flex gap-4">
          <div className="flex items-center gap-2">
            <div className="w-2.5 h-2.5 rounded-full bg-primary shadow-[0_0_6px_rgba(99,102,241,0.5)]"></div>
            <span className="text-[10px] font-mono text-on-surface-variant uppercase tracking-wider">High Freq</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2.5 h-2.5 rounded-full bg-slate-300"></div>
            <span className="text-[10px] font-mono text-on-surface-variant uppercase tracking-wider">Low Freq</span>
          </div>
        </div>
      </div>

      {/* Styled Pitch Backdrop with Nodes and Edges */}
      <div className="h-[360px] relative bg-[#0F172A] overflow-hidden pitch-grid group">
        {/* Pitch Lines */}
        <div className="absolute inset-0 opacity-15 pointer-events-none">
          {/* Halfway arc */}
          <div className="absolute inset-x-0 bottom-0 h-1/2 border-t-2 border-white rounded-t-[140px]"></div>
          <div className="absolute left-1/2 top-0 bottom-0 border-l-2 border-dotted border-white"></div>
          {/* Box outline */}
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[70%] h-[35%] border-2 border-b-0 border-white"></div>
        </div>

        {/* Connection vectors */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none">
          <defs>
            <linearGradient id="primaryGlow" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#6366F1" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#A855F7" stopOpacity="0.5" />
            </linearGradient>
          </defs>
          {connections.map((c, i) => (
            <line
              key={i}
              x1={`${c.from.x}%`}
              y1={`${c.from.y}%`}
              x2={`${c.to.x}%`}
              y2={`${c.to.y}%`}
              stroke={c.weight >= 4 ? "url(#primaryGlow)" : c.color}
              strokeOpacity={c.opacity}
              strokeWidth={c.weight}
              strokeDasharray={c.weight === 1 ? "4" : undefined}
              className="transition-all duration-300"
            />
          ))}
        </svg>

        {/* Player Token Nodes */}
        {/* Alisson (GK) */}
        {pAlisson && (
          <button
            onClick={() => setSelectedPlayerId(pAlisson.id)}
            style={{ left: `${pos1.x}%`, top: `${pos1.y}%` }}
            className={`absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center gap-1.5 focus:outline-none z-10`}
          >
            <div
              className={`w-9 h-9 rounded-full text-xs font-black flex items-center justify-center border-2 transition-all cursor-pointer ${
                selectedPlayerId === pAlisson.id
                  ? "border-primary bg-indigo-50 text-indigo-700 scale-110 shadow-lg shadow-indigo-500/30"
                  : "border-slate-350 bg-white text-slate-900 hover:border-white shadow"
              }`}
            >
              {pAlisson.number}
            </div>
            <span className="text-[9px] font-mono font-bold text-white bg-slate-950/70 px-1.5 py-0.5 rounded uppercase tracking-tighter">
              {pAlisson.name}
            </span>
          </button>
        )}

        {/* Virgil (LCB) */}
        {pVirgil && (
          <button
            onClick={() => setSelectedPlayerId(pVirgil.id)}
            style={{ left: `${pos4.x}%`, top: `${pos4.y}%` }}
            className="absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center gap-1.5 focus:outline-none z-10"
          >
            <div
              className={`w-9 h-9 rounded-full text-xs font-black flex items-center justify-center border-2 transition-all cursor-pointer ${
                selectedPlayerId === pVirgil.id
                  ? "border-primary bg-indigo-50 text-indigo-700 scale-110 shadow-lg shadow-indigo-500/30"
                  : "border-slate-350 bg-white text-slate-900 hover:border-white shadow"
              }`}
            >
              {pVirgil.number}
            </div>
            <span className="text-[9px] font-mono font-bold text-white bg-slate-950/70 px-1.5 py-0.5 rounded uppercase tracking-tighter">
              {pVirgil.name}
            </span>
          </button>
        )}

        {/* Ibou (RCB) */}
        {pIbou && (
          <button
            onClick={() => setSelectedPlayerId(pIbou.id)}
            style={{ left: `${pos5.x}%`, top: `${pos5.y}%` }}
            className="absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center gap-1.5 focus:outline-none z-10"
          >
            <div
              className={`w-9 h-9 rounded-full text-xs font-black flex items-center justify-center border-2 transition-all cursor-pointer ${
                selectedPlayerId === pIbou.id
                  ? "border-primary bg-indigo-50 text-indigo-700 scale-110 shadow-lg shadow-indigo-500/30"
                  : "border-slate-350 bg-white text-slate-900 hover:border-white shadow"
              }`}
            >
              {pIbou.number}
            </div>
            <span className="text-[9px] font-mono font-bold text-white bg-slate-950/70 px-1.5 py-0.5 rounded uppercase tracking-tighter">
              {pIbou.name}
            </span>
          </button>
        )}

        {/* Mac Allister / Goretzka (CM) */}
        {pGoretzka && (
          <button
            onClick={() => setSelectedPlayerId(pGoretzka.id)}
            style={{ left: `${pos10.x}%`, top: `${pos10.y}%` }}
            className="absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center gap-1.5 focus:outline-none z-10"
          >
            <div
              className={`w-11 h-11 rounded-full text-sm font-black flex items-center justify-center border-3 transition-all cursor-pointer animate-pulse-soft ${
                selectedPlayerId === pGoretzka.id
                  ? "border-primary bg-indigo-50 text-indigo-700 scale-110 shadow-lg shadow-indigo-500/40"
                  : "border-indigo-400 bg-white text-indigo-600 hover:border-white shadow-lg"
              }`}
            >
              {pGoretzka.number}
            </div>
            <span className="text-[9px] font-mono font-bold text-white bg-slate-950/70 px-1.5 py-0.5 rounded uppercase tracking-tighter">
              {pGoretzka.name}
            </span>
          </button>
        )}

        {/* Salah (RW/ST) */}
        {pSalah && (
          <button
            onClick={() => setSelectedPlayerId(pSalah.id)}
            style={{ left: `${pos11.x}%`, top: `${pos11.y}%` }}
            className="absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center gap-1.5 focus:outline-none z-10"
          >
            <div
              className={`w-9 h-9 rounded-full text-xs font-black flex items-center justify-center border-2 transition-all cursor-pointer ${
                selectedPlayerId === pSalah.id
                  ? "border-primary bg-indigo-50 text-indigo-700 scale-110 shadow-lg shadow-indigo-500/30"
                  : "border-slate-350 bg-white text-slate-900 hover:border-white shadow"
              }`}
            >
              {pSalah.number}
            </div>
            <span className="text-[9px] font-mono font-bold text-white bg-slate-950/70 px-1.5 py-0.5 rounded uppercase tracking-tighter">
              {pSalah.name}
            </span>
          </button>
        )}
      </div>

      {/* Passing Statistics Table Custom Footer */}
      <div className="p-4 bg-slate-50 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-t border-slate-100">
        <div className="flex items-center gap-4">
          <div className="flex -space-x-2">
            <div className="w-8 h-8 rounded-full border-2 border-white bg-slate-700 flex items-center justify-center text-[10px] font-extrabold text-white">
              {pGoretzka?.number || 8}
            </div>
            <div className="w-8 h-8 rounded-full border-2 border-white bg-slate-700 flex items-center justify-center text-[10px] font-extrabold text-white">
              {pVirgil?.number || 4}
            </div>
            <div className="w-8 h-8 rounded-full border-2 border-white bg-slate-700 flex items-center justify-center text-[10px] font-extrabold text-white">
              {pSalah?.number || 11}
            </div>
          </div>
          <div className="space-y-0.5">
            <span className="text-[10px] text-on-surface-variant font-mono uppercase block font-bold">Active Spotlights</span>
            <p className="text-xs text-slate-700">
              Selected: <strong className="text-indigo-600">#{selectedPlayer.number} {selectedPlayer.name}</strong> • {selectedPlayer.role}
            </p>
          </div>
        </div>
        <p className="text-[11px] font-body-md text-on-surface-variant italic self-end sm:self-center font-medium">
          Primary build-up axis: Right Flank Vertical
        </p>
      </div>
    </section>
  );
}

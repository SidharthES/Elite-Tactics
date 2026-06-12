import React, { useState, useRef, useEffect } from "react";
import { Player, Formation, Strategy } from "../types";
import { FORMATION_COORDINATES, DEFAULT_PLAYERS } from "../data";
import { motion, AnimatePresence } from "motion/react";
import { RotateCcw, Play, Check, Server, Sparkles, HelpCircle } from "lucide-react";

interface TacticalPitchEditorProps {
  players: Player[];
  onPlayersChange: (updated: Player[]) => void;
  formation: Formation;
  onFormationChange: (formation: Formation) => void;
  strategy: Strategy;
}

export default function TacticalPitchEditor({
  players,
  onPlayersChange,
  formation,
  onFormationChange,
  strategy,
}: TacticalPitchEditorProps) {
  const [selectedPlayerId, setSelectedPlayerId] = useState<string | null>("p11"); // Start with Salah
  const [draggedPlayerId, setDraggedPlayerId] = useState<string | null>(null);
  const [isSimulatingPlay, setIsSimulatingPlay] = useState(false);
  const [ballPos, setBallPos] = useState({ x: 50, y: 55 }); // Initial center ball location
  
  const pitchRef = useRef<HTMLDivElement>(null);

  // Re-align players based on selected formation
  const applyFormation = (formName: Formation) => {
    const coords = FORMATION_COORDINATES[formName];
    const updated = players.map((p, idx) => {
      if (idx < coords.length) {
        return {
          ...p,
          x: coords[idx].x,
          y: coords[idx].y,
        };
      }
      return p;
    });
    onPlayersChange(updated);
  };

  const handleFormationSelect = (formValue: Formation) => {
    onFormationChange(formValue);
    applyFormation(formValue);
  };

  // Reset to default settings
  const handleReset = () => {
    onFormationChange("433");
    onPlayersChange(DEFAULT_PLAYERS);
    setBallPos({ x: 50, y: 55 });
    setIsSimulatingPlay(false);
  };

  // Drag and drop event handlers using native pointer events
  const handlePointerDown = (playerId: string, e: React.PointerEvent) => {
    e.preventDefault();
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
    setDraggedPlayerId(playerId);
    setSelectedPlayerId(playerId);
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!draggedPlayerId || !pitchRef.current) return;

    const bounds = pitchRef.current.getBoundingClientRect();
    const clientX = e.clientX;
    const clientY = e.clientY;

    // Calculate percentage coords bounded between 3% and 97% to keep within boundaries
    let pctX = Math.round(((clientX - bounds.left) / bounds.width) * 100);
    let pctY = Math.round(((clientY - bounds.top) / bounds.height) * 100);

    pctX = Math.min(97, Math.max(3, pctX));
    pctY = Math.min(97, Math.max(3, pctY));

    // Update coordinates
    const updated = players.map((p) => {
      if (p.id === draggedPlayerId) {
        return { ...p, x: pctX, y: pctY };
      }
      return p;
    });
    onPlayersChange(updated);
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    if (draggedPlayerId) {
      (e.target as HTMLElement).releasePointerCapture(e.pointerId);
      setDraggedPlayerId(null);
    }
  };

  // Simulate a classic winger tactical play animation!
  const triggerPlaySimulation = () => {
    if (isSimulatingPlay) return;

    setIsSimulatingPlay(true);
    setBallPos({ x: 35, y: 48 }); // Ball starts at CDM (Kimmich/Mac Allister)

    // Sequence of ball movements simulating a rapid buildup attack
    setTimeout(() => {
      setBallPos({ x: 80, y: 35 }); // Ball moves to LW
    }, 800);

    setTimeout(() => {
      // Winger drives deep and centers
      setBallPos({ x: 74, y: 15 });
    }, 1600);

    setTimeout(() => {
      // Cutback and strike
      setBallPos({ x: 51, y: 12 });
    }, 2400);

    setTimeout(() => {
      // Reset after simulation completes
      setIsSimulatingPlay(false);
      setBallPos({ x: 50, y: 55 });
    }, 3500);
  };

  const selectedPlayer = players.find((p) => p.id === selectedPlayerId);

  return (
    <div className="flex flex-col gap-6" id="tactical-board-section">
      {/* 2D Pitch View Container */}
      <div 
        ref={pitchRef}
        onPointerMove={handlePointerMove}
        className="pitch-container rounded-xl relative border border-slate-700/50 select-none bg-[#0F172A] overflow-hidden"
        style={{ height: "calc(100vh - 220px)", minHeight: "480px" }}
      >
        {/* Pitch Lines (SVG Background) */}
        <svg className="absolute inset-0 w-full h-full" preserveAspectRatio="none" viewBox="0 0 100 100">
          {/* External Border */}
          <rect x="5" y="5" width="90" height="90" fill="none" stroke="rgba(255,255,255,0.15)" strokeWidth="0.5" />
          
          {/* Halfway line */}
          <line x1="5" y1="50" x2="95" y2="50" stroke="rgba(255,255,255,0.15)" strokeWidth="0.5" />
          
          {/* Center Circle */}
          <circle cx="50" cy="50" r="12" fill="none" stroke="rgba(255,255,255,0.15)" strokeWidth="0.5" />
          <circle cx="50" cy="50" r="0.5" fill="rgba(255,255,255,0.4)" />
          
          {/* Top Penalty Box */}
          <rect x="25" y="5" width="50" height="15" fill="none" stroke="rgba(255,255,255,0.15)" strokeWidth="0.5" />
          <rect x="38" y="5" width="24" height="6" fill="none" stroke="rgba(255,255,255,0.15)" strokeWidth="0.5" />
          
          {/* Bottom Penalty Box */}
          <rect x="25" y="80" width="50" height="15" fill="none" stroke="rgba(255,255,255,0.15)" strokeWidth="0.5" />
          <rect x="38" y="89" width="24" height="6" fill="none" stroke="rgba(255,255,255,0.15)" strokeWidth="0.5" />

          {/* Dotted Arrow Lines depicting wing-run channels (as shown in PDF) */}
          <path d="M 15,35 Q 22,50 15,65" fill="none" stroke="#6366F1" strokeDasharray="1.5,1.5" strokeWidth="0.4" className="opacity-45" />
          <path d="M 85,35 Q 78,50 85,65" fill="none" stroke="#6366F1" strokeDasharray="1.5,1.5" strokeWidth="0.4" className="opacity-45" />
          <line x1="50" y1="15" x2="50" y2="28" stroke="#6366F1" strokeWidth="0.3" className="opacity-45" />
        </svg>

        {/* Tactical overlay information overlay */}
        <div className="absolute top-4 right-4 flex flex-col gap-2 z-20">
          <div className="bg-slate-900/90 text-slate-100 text-[10px] sm:text-xs rounded-lg px-3 py-1.5 flex items-center gap-2 border border-slate-750/50 backdrop-blur-md">
            <span className="w-2 h-2 rounded-full bg-primary shadow-[0_0_6px_rgba(99,102,241,0.5)]"></span>
            <span className="font-mono text-on-surface uppercase tracking-wider font-bold">Pressing Intensity: High</span>
          </div>
          <div className="bg-slate-900/90 text-slate-100 text-[10px] sm:text-xs rounded-lg px-3 py-1.5 flex items-center gap-2 border border-slate-750/50 backdrop-blur-md">
            <span className="w-2 h-2 rounded-full bg-indigo-400"></span>
            <span className="font-mono text-on-surface uppercase tracking-wider font-bold">Focus: Half Spaces</span>
          </div>
        </div>

        {/* Draggable Player Tokens */}
        {players.map((p) => {
          const isSelected = p.id === selectedPlayerId;
          const isDM = p.number === 6; // Special glowing ring forDM like screenshot
          return (
            <div
              key={p.id}
              onPointerDown={(e) => handlePointerDown(p.id, e)}
              onPointerUp={handlePointerUp}
              style={{
                left: `${p.x}%`,
                top: `${p.y}%`,
                touchAction: "none",
              }}
              className="absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center cursor-grab active:cursor-grabbing z-10 p-2"
            >
              <div
                className={`w-10 h-10 rounded-full border-2 flex items-center justify-center font-black text-xs transition-all shadow-lg ${
                  isSelected
                    ? "border-primary bg-indigo-50 text-indigo-700 scale-110 shadow-lg shadow-indigo-500/30"
                    : isDM
                    ? "border-indigo-400 bg-white/20 text-indigo-200 shadow-md"
                    : "border-slate-300 bg-white text-slate-800 hover:border-slate-800"
                }`}
              >
                {p.number}
              </div>
              <span
                className={`text-[9px] font-mono font-bold mt-1 shadow-md px-1.5 py-0.5 rounded tracking-tighter transition-colors select-none text-center ${
                  isSelected
                    ? "bg-primary text-white"
                    : "bg-slate-950/70 text-white"
                }`}
              >
                {p.name}
              </span>
            </div>
          );
        })}

        {/* Dynamic Ball showing play simulation */}
        <AnimatePresence>
          {isSimulatingPlay && (
            <motion.div
              layoutId="buildup-ball"
              animate={{ x: `${ballPos.x}vw`, y: `${ballPos.y}vh` }}
              transition={{ type: "spring", stiffness: 100, damping: 15 }}
              style={{
                left: `${ballPos.x}%`,
                top: `${ballPos.y}%`,
              }}
              className="absolute -translate-x-1/2 -translate-y-1/2 w-4.5 h-4.5 bg-[#d8e2ff] rounded-full border border-white shadow-[0_0_12px_rgba(99,102,241,0.5)] z-25 flex items-center justify-center"
            >
              <div className="w-2.5 h-2.5 bg-primary rounded-full"></div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Floating Tactical Panel (Roster Configurator / Preset Selectors) */}
      <div className="glass-panel rounded-xl p-5 border border-slate-200 bg-white shadow-[0_4px_20px_rgba(15,23,42,0.02)]">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
          {/* Formation, strategy selectors */}
          <div className="md:col-span-8 flex flex-col sm:flex-row gap-6">
            <div className="flex flex-col">
              <span className="text-[10px] font-mono text-on-surface-variant uppercase tracking-wider mb-2 block font-bold">Tactical Formation</span>
              <select
                value={formation}
                onChange={(e) => handleFormationSelect(e.target.value as Formation)}
                className="bg-slate-50 border border-slate-200 rounded-lg text-slate-800 font-bold py-2 col-indigo-400 px-3 focus:outline-none focus:ring-1 focus:ring-primary text-sm cursor-pointer"
              >
                <option value="433" className="bg-white text-slate-900">4 - 3 - 3 Attack</option>
                <option value="4231" className="bg-white text-slate-900">4 - 2 - 3 - 1 Wide</option>
                <option value="352" className="bg-white text-slate-900">3 - 5 - 2 Flat</option>
                <option value="532" className="bg-white text-slate-900">5 - 3 - 2 Defensive</option>
              </select>
            </div>

            <div className="w-px h-12 bg-slate-200 hidden sm:block"></div>

            {/* Selected Player Role Customization Card */}
            {selectedPlayer ? (
              <div className="flex-1 space-y-1.5">
                <span className="text-[10px] font-mono text-on-surface-variant uppercase tracking-wider block font-bold">Currently Editing</span>
                <div className="flex items-center gap-3 bg-slate-50 px-3 py-1.5 rounded-lg border border-slate-200/50">
                  <div className="w-7 h-7 rounded-full bg-primary/15 border border-primary/35 flex items-center justify-center text-xs font-bold text-primary">
                    {selectedPlayer.number}
                  </div>
                  <div className="flex-1">
                    <input
                      type="text"
                      value={selectedPlayer.name}
                      onChange={(e) => {
                        const updated = players.map(p => p.id === selectedPlayer.id ? { ...p, name: e.target.value.toUpperCase() } : p);
                        onPlayersChange(updated);
                      }}
                      className="bg-transparent border-none p-0 text-xs font-black text-slate-950 focus:ring-0 focus:outline-none cursor-text w-24 tracking-tighter"
                      placeholder="NAME"
                    />
                    <select
                      value={selectedPlayer.role}
                      onChange={(e) => {
                        const updated = players.map(p => p.id === selectedPlayer.id ? { ...p, role: e.target.value } : p);
                        onPlayersChange(updated);
                      }}
                      className="bg-transparent border-none p-0 text-[11px] text-on-surface-variant focus:ring-0 focus:outline-none cursor-pointer block tracking-tight select-none mt-0.5 font-semibold text-slate-550"
                    >
                      <option className="bg-white text-slate-800" value="Sweeper Keeper (Su)">Sweeper Keeper (Su)</option>
                      <option className="bg-white text-slate-800" value="Ball Playing Defender (De)">Ball Playing Defender (De)</option>
                      <option className="bg-white text-slate-800" value="No-Nonsense Defender (De)">No-Nonsense Defender (De)</option>
                      <option className="bg-white text-slate-800" value="Inverted Wing Back (Su)">Inverted Wing Back (Su)</option>
                      <option className="bg-white text-slate-800" value="Libero (Su)">Libero (Su)</option>
                      <option className="bg-white text-slate-800" value="Box To Box Midfielder">Box To Box Midfielder</option>
                      <option className="bg-white text-slate-800" value="Deep Lying Playmaker">Deep Lying Playmaker</option>
                      <option className="bg-white text-slate-800" value="Advanced Playmaker (At)">Advanced Playmaker (At)</option>
                      <option className="bg-white text-slate-800" value="Inverted Winger (At)">Inverted Winger (At)</option>
                      <option className="bg-white text-slate-800" value="Inside Forward (Su)">Inside Forward (Su)</option>
                      <option className="bg-white text-slate-800" value="Complete Forward (At)">Complete Forward (At)</option>
                    </select>
                  </div>
                </div>
              </div>
            ) : (
              <div className="flex-1 flex items-center justify-center text-xs text-on-surface-variant font-mono">
                Click any player token to modify squad parameters
              </div>
            )}
          </div>

          {/* Quick Actions Buttons */}
          <div className="md:col-span-4 flex justify-end gap-2.5 w-full">
            <button
              onClick={triggerPlaySimulation}
              disabled={isSimulatingPlay}
              className={`bg-indigo-600 text-white hover:bg-slate-900 px-5 py-2.5 rounded-xl font-bold transition-all active:scale-95 flex items-center gap-2 text-xs sm:text-sm shadow-md shadow-indigo-600/10 ${
                isSimulatingPlay ? "opacity-60 cursor-not-allowed" : "cursor-pointer"
              }`}
            >
              <Play size={15} fill="currentColor" />
              Simulate Play
            </button>
            <button
              onClick={handleReset}
              className="border border-slate-200 hover:bg-slate-50 text-slate-705 p-2.5 rounded-full transition-all cursor-pointer flex items-center justify-center bg-white"
              title="Reset configuration"
            >
              <RotateCcw size={16} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

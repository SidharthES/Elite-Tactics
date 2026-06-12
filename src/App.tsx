import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Player, TeamConfig, MatchStats, Formation, Strategy } from "./types";
import { DEFAULT_PLAYERS, STRATEGY_STATS } from "./data";
import RadarChart from "./components/RadarChart";
import PassingNetwork from "./components/PassingNetwork";
import TacticalPitchEditor from "./components/TacticalPitchEditor";
import MatchSimulator from "./components/MatchSimulator";
import TeamCustomizer from "./components/TeamCustomizer";
import AICoachPanel from "./components/AICoachPanel";
import { 
  Menu, 
  Save, 
  Compass, 
  Sliders, 
  BarChart2, 
  Play, 
  Target, 
  PieChart, 
  Zap, 
  TrendingUp, 
  X, 
  ShieldCheck,
  Award 
} from "lucide-react";

export default function App() {
  const [activeTab, setActiveTab] = useState<"pitch" | "tactics" | "analysis" | "simulator">("analysis");
  const [players, setPlayers] = useState<Player[]>(DEFAULT_PLAYERS);
  const [formation, setFormation] = useState<Formation>("433");
  const [teamConfig, setTeamConfig] = useState<TeamConfig>({
    name: "ELITE TACTICS",
    opponentName: "MUNICH FC",
    color: "#adc6ff",
    opponentColor: "#ffb3b1",
    formation: "433",
    strategy: "Gegenpressing",
  });
  
  // Dynamic stats initially loaded from selection
  const [stats, setStats] = useState<MatchStats>(STRATEGY_STATS["Gegenpressing"]);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);

  // Load from local storage if available
  useEffect(() => {
    const saved = localStorage.getItem("elite-tactics-state");
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (parsed.players) setPlayers(parsed.players);
        if (parsed.formation) setFormation(parsed.formation);
        if (parsed.teamConfig) {
          setTeamConfig(parsed.teamConfig);
          // Sync baseline stats
          if (parsed.teamConfig.strategy) {
            setStats(STRATEGY_STATS[parsed.teamConfig.strategy as Strategy]);
          }
        }
      } catch (err) {
        console.error("Failed to load layout state:", err);
      }
    }
  }, []);

  // Sync stats when team strategy profiles are changed in customization screen
  useEffect(() => {
    if (teamConfig.strategy) {
      setStats(STRATEGY_STATS[teamConfig.strategy]);
    }
  }, [teamConfig.strategy]);

  const handleSaveState = () => {
    localStorage.setItem(
      "elite-tactics-state",
      JSON.stringify({
        players,
        formation,
        teamConfig,
      })
    );
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 2500);
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#1E293B] font-sans antialiased pb-28">
      
      {/* Top Banner Header App Bar */}
      <header className="bg-white/85 backdrop-blur-md fixed top-0 w-full z-40 border-b border-slate-200/80 flex justify-between items-center px-4 md:px-8 h-12 shadow-[0_1px_3px_rgba(15,23,42,0.02)]">
        <div className="flex items-center gap-4">
          <button 
            onClick={() => setIsSidebarOpen(true)}
            className="text-primary hover:bg-slate-100 p-1 rounded-lg transition-transform active:scale-95 cursor-pointer"
          >
            <Menu size={20} />
          </button>
          <div className="flex items-center gap-2">
            <h1 className="text-sm md:text-base font-extrabold text-slate-900 uppercase tracking-wider flex items-center gap-2">
              <span className="w-2.5 h-2.5 bg-gradient-to-r from-primary to-purple-500 rounded"></span>
              Elite Tactics
            </h1>
            <span className="text-[10px] text-on-surface-variant font-mono border border-slate-200/80 px-1.5 py-0.25 rounded bg-slate-50 hidden sm:inline">
              V2.5.0
            </span>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <span className="text-[10px] font-mono text-on-surface-variant uppercase tracking-widest hidden md:inline">
            Tactical Analysis Suite
          </span>
          
          {/* Saved Notification */}
          {saveSuccess && (
            <span className="text-[10px] text-primary font-mono bg-indigo-50 border border-indigo-100 px-2 py-1 rounded animate-pulse">
              LAYOUT SAVED
            </span>
          )}

          <button 
            onClick={handleSaveState}
            className="text-primary hover:bg-slate-100 p-1 rounded-lg transition-transform active:scale-95 cursor-pointer flex items-center justify-center border border-slate-200/40"
            title="Save tactics state"
          >
            <Save size={18} />
          </button>
        </div>
      </header>

      {/* Main Container Wrapper */}
      <main className="pt-16 px-4 md:px-8 max-w-7xl mx-auto space-y-6">
        
        {/* Dynamic Screen Title Description */}
        <section className="flex flex-col md:flex-row md:items-end justify-between gap-4 mt-4">
          <div>
            <span className="text-[10px] font-mono text-primary uppercase tracking-widest block font-bold">
              {activeTab === "analysis" ? "Performance Report" : "Match Control Deck"}
            </span>
            <h2 className="text-xl md:text-2xl font-black tracking-tight text-slate-900 uppercase mt-1">
              {activeTab === "analysis" && "Tactical Analysis"}
              {activeTab === "tactics" && "Matchday Tactics Board"}
              {activeTab === "pitch" && "Roster & Formations List"}
              {activeTab === "simulator" && "Play Simulator Logs"}
            </h2>
          </div>

          <div className="flex gap-2">
            <div className="glass-panel px-3.5 py-1.5 rounded-lg flex items-center gap-2.5 bg-white/80">
              <div className="w-2.5 h-2.5 bg-primary rounded-full animate-pulse shadow-[0_0_8px_rgba(99,102,241,0.5)]"></div>
              <span className="font-mono text-[10px] text-slate-700 tracking-widest uppercase">
                {activeTab === "simulator" ? "LIVE SIMULATOR" : "Live Match: 64'"}
              </span>
            </div>
          </div>
        </section>

        {/* Tab Selection Page Router */}
        <div>
          {/* 1. ANALYSIS TAB SCREEN */}
          {activeTab === "analysis" && (
            <div className="space-y-6 animate-fadeIn transition-opacity">
              
              {/* Primary Dual Columns */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                
                {/* 1. Tactical Hex Radar Analyzer */}
                <div className="lg:col-span-4 flex flex-col justify-between">
                  <RadarChart stats={stats} onStatsChange={setStats} />
                </div>

                {/* 2. Passing Connections Network */}
                <PassingNetwork players={players} />
              </div>

              {/* Secondary Stats Grid */}
              <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
                
                {/* Expected Goals (xG) card */}
                <div className="glass-panel p-5 rounded-xl flex flex-col justify-between gap-4 bg-[#141615]">
                  <div className="flex justify-between items-start">
                    <h4 className="font-mono text-[11px] text-on-surface-variant uppercase tracking-wider font-bold">Expected Goals (xG)</h4>
                    <Target size={18} className="text-primary" />
                  </div>
                  <div className="flex items-baseline gap-2.5">
                    <span className="text-3xl font-extrabold text-white tracking-tight">{stats.xg.toFixed(2)}</span>
                    <span className="text-primary font-mono text-[10px] tracking-wider uppercase bg-primary/5 py-0.5 px-1.5 rounded">
                      +0.8 vs Avg
                    </span>
                  </div>
                  <div className="grid grid-cols-2 gap-2 mt-2">
                    <div className="p-2.5 bg-white/3 rounded-lg border border-white/5">
                      <p className="text-[9px] font-mono text-on-surface-variant uppercase tracking-wider">Open Play</p>
                      <p className="font-mono text-sm font-bold text-white mt-1">{stats.openPlayXg.toFixed(2)}</p>
                    </div>
                    <div className="p-2.5 bg-white/3 rounded-lg border border-white/5">
                      <p className="text-[9px] font-mono text-on-surface-variant uppercase tracking-wider">Set Piece</p>
                      <p className="font-mono text-sm font-bold text-white mt-1">{stats.setPieceXg.toFixed(2)}</p>
                    </div>
                  </div>
                </div>

                {/* Possession card */}
                <div className="glass-panel p-5 rounded-xl flex flex-col justify-between gap-4 bg-[#141615]">
                  <div className="flex justify-between items-start">
                    <h4 className="font-mono text-[11px] text-on-surface-variant uppercase tracking-wider font-bold">Possession Summary</h4>
                    <PieChart size={18} className="text-primary" />
                  </div>
                  <div className="flex items-baseline gap-2.5">
                    <span className="text-3xl font-extrabold text-white tracking-tight">{stats.possession}%</span>
                    <span className="text-on-surface-variant font-mono text-[10px] tracking-wider uppercase">Domination</span>
                  </div>
                  <div className="space-y-1">
                    <div className="flex justify-between text-[9px] font-mono uppercase tracking-wider">
                      <span>{teamConfig.name}</span>
                      <span>{teamConfig.opponentName}</span>
                    </div>
                    <div className="w-full flex h-3 rounded-full overflow-hidden border border-white/5">
                      <div className="bg-primary h-full transition-all duration-500" style={{ width: `${stats.possession}%` }}></div>
                      <div className="bg-[#353534] h-full transition-all duration-500" style={{ width: `${100 - stats.possession}%` }}></div>
                    </div>
                  </div>
                </div>

                {/* Pressing intensity PPDA card */}
                <div className="glass-panel p-5 rounded-xl flex flex-col justify-between gap-4 bg-[#141615]">
                  <div className="flex justify-between items-start">
                    <h4 className="font-mono text-[11px] text-on-surface-variant uppercase tracking-wider font-bold">Pressing Intensity (PPDA)</h4>
                    <Zap size={18} className="text-primary" />
                  </div>
                  <div className="flex items-baseline gap-2.5">
                    <span className="text-3xl font-extrabold text-white tracking-tight">{stats.ppda.toFixed(1)}</span>
                    <span className="text-primary font-mono text-[10px] tracking-wider uppercase">High Press</span>
                  </div>
                  
                  {/* Histogram columns representation stats */}
                  <div className="flex gap-1.5 h-10 items-end mt-2">
                    <div className="flex-1 bg-primary/20 h-[40%] rounded" title="0-15'"></div>
                    <div className="flex-1 bg-primary/30 h-[60%] rounded" title="15-30'"></div>
                    <div className="flex-1 bg-primary/50 h-[90%] rounded" title="30-45'"></div>
                    <div className="flex-1 bg-primary h-[100%] rounded shadow-[0_0_4px_#adc6ff]" title="45-60'"></div>
                    <div className="flex-1 bg-primary/40 h-[70%] rounded" title="60-75'"></div>
                    <div className="flex-1 bg-primary/10 h-[30%] rounded" title="75-90'"></div>
                  </div>
                  <p className="text-[9px] text-on-surface-variant font-mono uppercase tracking-widest text-center mt-1">
                    passes allowed per defensive action
                  </p>
                </div>
              </section>

              {/* Strategic Insights sections */}
              <section className="grid grid-cols-1 md:grid-cols-4 gap-6">
                
                {/* Dynamically powered Coach Assistant card */}
                <AICoachPanel players={players} config={teamConfig} stats={stats} />

                {/* Field tilt ratio details */}
                <div className="md:col-span-2 glass-panel p-6 rounded-xl flex items-center justify-between gap-6 bg-[#161817]">
                  <div className="flex-1 space-y-2">
                    <h5 className="font-mono text-[11px] text-on-surface-variant uppercase tracking-wider font-bold">Field Tilt Percentage</h5>
                    <div className="flex items-baseline gap-3">
                      <span className="text-3xl font-extrabold font-mono text-primary">{stats.fieldTilt}%</span>
                      <span className="text-on-surface-variant font-sans text-xs">
                        passes in the attacking third
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-400">
                      Indicates complete territory domination over {teamConfig.opponentName}. Winger spacing is effective.
                    </p>
                  </div>

                  {/* Circular progress canvas metrics */}
                  <div className="w-24 h-24 shrink-0 relative">
                    <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
                      <path 
                        d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" 
                        fill="none" 
                        stroke="rgba(255,255,255,0.06)" 
                        strokeWidth="3.5" 
                      />
                      <path 
                        d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" 
                        fill="none" 
                        stroke="#adc6ff" 
                        strokeDasharray={`${stats.fieldTilt}, 100`} 
                        strokeWidth="3.5"
                        strokeLinecap="round"
                        className="transition-all duration-1000"
                      />
                    </svg>
                    <div className="absolute inset-0 flex items-center justify-center text-primary">
                      <TrendingUp size={20} />
                    </div>
                  </div>
                </div>
              </section>

            </div>
          )}

          {/* 2. PLAYER BOARD/TACTICS TAB SCREEN */}
          {activeTab === "tactics" && (
            <div className="animate-fadeIn">
              <TacticalPitchEditor 
                players={players} 
                onPlayersChange={setPlayers}
                formation={formation}
                onFormationChange={setFormation}
                strategy={teamConfig.strategy}
              />
            </div>
          )}

          {/* 3. ROSTER CUSTOMIZATION TAB SCREEN */}
          {activeTab === "pitch" && (
            <div className="animate-fadeIn">
              <TeamCustomizer 
                config={teamConfig}
                onConfigChange={setTeamConfig}
                players={players}
                onPlayersChange={setPlayers}
              />
            </div>
          )}

          {/* 4. PLAY SIMULATOR TAB SCREEN */}
          {activeTab === "simulator" && (
            <div className="animate-fadeIn">
              <MatchSimulator players={players} />
            </div>
          )}
        </div>

      </main>

      {/* Resource Credits Navigation Sidebar Drawer */}
      <AnimatePresence>
        {isSidebarOpen && (
          <>
            {/* Backdrop */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.4 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsSidebarOpen(false)}
              className="fixed inset-0 bg-slate-900/60 z-50 cursor-pointer backdrop-blur-sm"
            />

            {/* Content panel */}
            <motion.div 
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "tween", duration: 0.25 }}
              className="fixed inset-y-0 left-0 w-[280px] bg-[#0F172A] p-6 z-55 flex flex-col justify-between border-r border-slate-800 shadow-2xl text-slate-100"
            >
              <div className="space-y-6">
                <div className="flex justify-between items-center pb-4 border-b border-slate-800">
                  <div className="flex items-center gap-2">
                    <Award className="text-primary w-5 h-5 animate-bounce" />
                    <h3 className="font-bold text-white tracking-widest text-xs font-mono uppercase">Dashboard info</h3>
                  </div>
                  <button 
                    onClick={() => setIsSidebarOpen(false)}
                    className="text-slate-400 hover:text-white cursor-pointer p-1 rounded-full hover:bg-slate-800 transition-colors"
                  >
                    <X size={18} />
                  </button>
                </div>

                <div className="space-y-4 text-xs font-mono">
                  <div className="space-y-1">
                    <p className="text-[10px] text-slate-400 uppercase tracking-wider block font-bold">Concept</p>
                    <p className="text-white font-semibold">Elite Tactics Match Analyzer</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-[10px] text-slate-400 uppercase tracking-wider block font-bold">Platform Mode</p>
                    <p className="text-white">Full-Stack Vite + Express Integration</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-[10px] text-slate-400 uppercase tracking-wider block font-bold">AI Companion</p>
                    <p className="text-indigo-400 font-bold">Gemini 3.5 Flash Model API Enabled</p>
                  </div>
                </div>

                <hr className="border-slate-800" />

                <div className="text-xs space-y-2 text-slate-400 leading-relaxed font-sans">
                  <p><strong>Elite Tactics</strong> empowers football analysts and coaches to plan setups, coordinate rosters, view historical connections, and model live simulated match play.</p>
                  <p className="text-[10px] text-slate-500 mt-2 font-mono uppercase">Saving parameters locally caches your custom configurations secure session after session.</p>
                </div>
              </div>

              <div className="flex items-center gap-2.5 bg-indigo-500/10 border border-indigo-500/20 p-3 rounded-xl text-xs">
                <ShieldCheck size={16} className="text-indigo-400 animate-pulse" />
                <span className="text-[10px] font-mono uppercase text-indigo-300 font-bold">Operational Environment Safe</span>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Floating Bottom Navigating Row bar */}
      <nav className="fixed bottom-6 left-4 right-4 z-40 bg-white/95 backdrop-blur-xl border border-slate-200/80 h-16 flex justify-around items-center px-4 md:px-8 rounded-2xl max-w-7xl inset-x-0 mx-auto shadow-[0_12px_30px_-5px_rgba(15,23,42,0.1),0_4px_12px_-2px_rgba(15,23,42,0.05)]">
        
        {/* Tab 1: Pitch (lineup edit) */}
        <button
          onClick={() => setActiveTab("pitch")}
          className={`flex items-center gap-2 justify-center transition-all duration-200 cursor-pointer active:scale-95 ${
            activeTab === "pitch" 
              ? "bg-primary text-white rounded-xl px-4 py-2 shadow-[0_4px_14px_rgba(99,102,241,0.35)] font-bold text-xs" 
              : "text-slate-500 hover:text-primary p-2"
          }`}
        >
          <Compass size={16} />
          <span className="text-[10px] font-semibold uppercase tracking-wider hidden sm:inline">Pitch</span>
        </button>

        {/* Tab 2: Tactics (draggable pitch editor) */}
        <button
          onClick={() => setActiveTab("tactics")}
          className={`flex items-center gap-2 justify-center transition-all duration-200 cursor-pointer active:scale-95 ${
            activeTab === "tactics" 
              ? "bg-primary text-white rounded-xl px-4 py-2 shadow-[0_4px_14px_rgba(99,102,241,0.35)] font-bold text-xs" 
              : "text-slate-500 hover:text-primary p-2"
          }`}
        >
          <Sliders size={16} />
          <span className="text-[10px] font-semibold uppercase tracking-wider hidden sm:inline">Tactics</span>
        </button>

        {/* Tab 3: Analysis REPORT (Default Active visual charts) */}
        <button
          onClick={() => setActiveTab("analysis")}
          className={`flex items-center gap-2 justify-center transition-all duration-200 cursor-pointer active:scale-95 ${
            activeTab === "analysis" 
              ? "bg-primary text-white rounded-xl px-4 py-2 shadow-[0_4px_14px_rgba(99,102,241,0.35)] font-bold text-xs" 
              : "text-slate-500 hover:text-primary p-2"
          }`}
        >
          <BarChart2 size={16} />
          <span className="text-[10px] font-semibold uppercase tracking-wider hidden sm:inline">Analysis</span>
        </button>

        {/* Tab 4: Simulator (running match timer log simulation) */}
        <button
          onClick={() => setActiveTab("simulator")}
          className={`flex items-center gap-2 justify-center transition-all duration-200 cursor-pointer active:scale-95 ${
            activeTab === "simulator" 
              ? "bg-primary text-white rounded-xl px-4 py-2 shadow-[0_4px_14px_rgba(99,102,241,0.35)] font-bold text-xs" 
              : "text-slate-500 hover:text-primary p-2"
          }`}
        >
          <Play size={16} />
          <span className="text-[10px] font-semibold uppercase tracking-wider hidden sm:inline">Simulator</span>
        </button>

      </nav>

    </div>
  );
}

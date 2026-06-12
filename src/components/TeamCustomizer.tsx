import { Player, TeamConfig, Strategy, Formation } from "../types";
import { STRATEGY_STATS } from "../data";
import { Shield, Settings2, Users, Flame, Save, Plus, Trash2 } from "lucide-react";

interface TeamCustomizerProps {
  config: TeamConfig;
  onConfigChange: (updated: TeamConfig) => void;
  players: Player[];
  onPlayersChange: (updated: Player[]) => void;
}

export default function TeamCustomizer({
  config,
  onConfigChange,
  players,
  onPlayersChange,
}: TeamCustomizerProps) {
  
  const handleStrategyChange = (strat: Strategy) => {
    onConfigChange({
      ...config,
      strategy: strat,
    });
  };

  const handlePlayerEdit = (id: string, name: string, num: number, role: string) => {
    const updated = players.map((p) => {
      if (p.id === id) {
        return { ...p, name: name.toUpperCase(), number: num, role };
      }
      return p;
    });
    onPlayersChange(updated);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6" id="team-customizer-dashboard">
      
      {/* Strategies Profile selector column */}
      <div className="lg:col-span-4 flex flex-col gap-6">
        <div className="glass-panel p-5 rounded-xl border border-slate-200 bg-white shadow-sm">
          <div className="flex items-center gap-2 mb-4">
            <Settings2 className="text-primary w-5 h-5 animate-spin-slow" />
            <h3 className="font-label-caps text-xs text-slate-900 uppercase tracking-widest font-bold">Tactical Strategy Profile</h3>
          </div>
          
          <div className="space-y-3">
            {(["Gegenpressing", "Tiki Taka", "Counter Attack", "Low Block"] as Strategy[]).map(
              (strat) => {
                const isActive = config.strategy === strat;
                const stats = STRATEGY_STATS[strat];
                
                return (
                  <button
                    key={strat}
                    onClick={() => handleStrategyChange(strat)}
                    className={`w-full text-left p-4 rounded-xl border transition-all cursor-pointer block ${
                      isActive
                        ? "bg-indigo-50/70 border-indigo-500 shadow-md shadow-indigo-600/5 text-slate-900"
                        : "bg-slate-50 border-slate-200 text-slate-800 hover:border-slate-300 hover:bg-slate-100"
                    }`}
                  >
                    <div className="flex justify-between items-center mb-1">
                      <span className={`font-extrabold text-sm ${isActive ? "text-indigo-600" : "text-slate-800"}`}>
                        {strat}
                      </span>
                      {isActive && (
                        <span className="text-[10px] bg-primary text-white px-1.5 py-0.25 rounded font-mono uppercase font-bold">
                          Active
                        </span>
                      )}
                    </div>
                    <p className={`text-[11px] font-mono font-medium ${isActive ? "text-indigo-805" : "text-slate-500"}`}>
                      POSS: {stats.possession}% • xG: {stats.xg.toFixed(2)} • PPDA: {stats.ppda.toFixed(1)}
                    </p>
                  </button>
                );
              }
            )}
          </div>
        </div>

        {/* Global Team Naming variables card */}
        <div className="glass-panel p-5 rounded-xl border border-slate-200 bg-white shadow-sm">
          <div className="flex items-center gap-2 mb-4">
            <Shield className="text-primary w-5 h-5" />
            <h3 className="font-label-caps text-xs text-slate-900 uppercase tracking-widest font-bold">Rivalry Settings</h3>
          </div>

          <div className="space-y-4 text-xs font-medium text-slate-700">
            <div className="space-y-1.5">
              <label className="text-on-surface-variant font-mono uppercase text-[10px] block font-bold tracking-wider">Your Club Name</label>
              <input
                type="text"
                value={config.name}
                onChange={(e) => onConfigChange({ ...config, name: e.target.value })}
                className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2.5 text-slate-900 focus:outline-none focus:ring-1 focus:ring-indigo-500 font-extrabold"
                placeholder="Elite Tactics"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-on-surface-variant font-mono uppercase text-[10px] block font-bold tracking-wider">Opposition Club Name</label>
              <input
                type="text"
                value={config.opponentName}
                onChange={(e) => onConfigChange({ ...config, opponentName: e.target.value })}
                className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2.5 text-slate-900 focus:outline-none focus:ring-1 focus:ring-indigo-500 font-extrabold"
                placeholder="Munich FC"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Roster sheet with quick inline edits */}
      <div className="lg:col-span-8 glass-panel p-5 rounded-xl border border-slate-200 bg-white shadow-sm flex flex-col justify-between" id="roster-sheet-panel">
        <div>
          <div className="flex items-center justify-between mb-4 pb-2 border-b border-slate-200">
            <div className="flex items-center gap-2">
              <Users className="text-primary w-5 h-5" />
              <h3 className="font-label-caps text-xs text-slate-900 uppercase tracking-widest font-bold">Roster & Positions Details</h3>
            </div>
            <span className="text-[10px] font-mono text-slate-700 font-bold uppercase bg-slate-100 py-1 px-2 rounded">
              {players.length} Players Registered
            </span>
          </div>

          {/* Table Header */}
          <div className="grid grid-cols-12 gap-3 text-[10px] font-mono text-on-surface-variant uppercase tracking-widest font-bold border-b border-slate-100 pb-2 mb-3">
            <div className="col-span-2">Jersey #</div>
            <div className="col-span-4">Player Name</div>
            <div className="col-span-6">Role / Operational Position</div>
          </div>

          {/* Players Rows list */}
          <div className="space-y-2.5 overflow-y-auto max-h-[380px] pr-2 custom-scrollbar">
            {players.map((p) => (
              <div 
                key={p.id}
                className="grid grid-cols-12 gap-3 items-center bg-slate-50/50 p-2 rounded-xl border border-slate-100 hover:border-slate-200 hover:bg-slate-50 transition-all font-medium text-slate-800"
              >
                {/* Number input */}
                <div className="col-span-2">
                  <input
                    type="number"
                    min="1"
                    max="99"
                    value={p.number}
                    onChange={(e) => handlePlayerEdit(p.id, p.name, parseInt(e.target.value) || p.number, p.role)}
                    className="w-11 bg-white border border-slate-200 rounded-md p-1 font-bold text-center text-indigo-600 text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </div>

                {/* Name string */}
                <div className="col-span-4">
                  <input
                    type="text"
                    value={p.name}
                    onChange={(e) => handlePlayerEdit(p.id, e.target.value, p.number, p.role)}
                    className="w-full bg-white border border-slate-200 rounded-md p-1 text-slate-900 text-xs font-bold focus:ring-1 focus:ring-primary focus:outline-none tracking-tight"
                  />
                </div>

                {/* Role select */}
                <div className="col-span-6">
                  <select
                    value={p.role}
                    onChange={(e) => handlePlayerEdit(p.id, p.name, p.number, e.target.value)}
                    className="w-full bg-white border border-slate-200 rounded-md p-1 text-slate-700 text-[11px] font-semibold focus:ring-1 focus:ring-primary focus:outline-none cursor-pointer"
                  >
                    <option className="bg-white text-slate-850" value="Sweeper Keeper (Su)">Sweeper Keeper (Su)</option>
                    <option className="bg-white text-slate-850" value="Ball Playing Defender (De)">Ball Playing Defender (De)</option>
                    <option className="bg-white text-slate-850" value="No-Nonsense Defender (De)">No-Nonsense Defender (De)</option>
                    <option className="bg-white text-slate-850" value="Inverted Wing Back (Su)">Inverted Wing Back (Su)</option>
                    <option className="bg-white text-slate-850" value="Libero (Su)">Libero (Su)</option>
                    <option className="bg-white text-slate-850" value="Box To Box Midfielder">Box To Box Midfielder</option>
                    <option className="bg-white text-slate-850" value="Deep Lying Playmaker">Deep Lying Playmaker</option>
                    <option className="bg-white text-slate-850" value="Advanced Playmaker (At)">Advanced Playmaker (At)</option>
                    <option className="bg-white text-slate-850" value="Inverted Winger (At)">Inverted Winger (At)</option>
                    <option className="bg-white text-slate-850" value="Inside Forward (Su)">Inside Forward (Su)</option>
                    <option className="bg-white text-slate-850" value="Complete Forward (At)">Complete Forward (At)</option>
                  </select>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-indigo-50/50 border border-indigo-100 rounded-xl p-3.5 flex items-center gap-3 mt-4">
          <Flame className="w-5 h-5 text-primary shrink-0" />
          <p className="text-[11px] text-on-surface-variant leading-normal font-medium">
            Editing player metrics and strategy setups here propagates automatically across the{" "}
            <strong>Passing Network Diagram</strong>, the <strong>Tactics Board</strong>, and the active{" "}
            <strong>Match Simulator</strong> loops.
          </p>
        </div>
      </div>

    </div>
  );
}

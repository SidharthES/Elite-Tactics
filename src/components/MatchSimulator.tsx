import { useState, useEffect } from "react";
import { Player, TacticalLogEntry } from "../types";
import { SIMULATION_TIMELINE, SIMULATION_TIMELINE as simData, INITIAL_LOG_ENTRIES } from "../data";
import { Play, Pause, SkipForward, SkipBack, RotateCcw, Award } from "lucide-react";

interface MatchSimulatorProps {
  players: Player[];
}

export default function MatchSimulator({ players }: MatchSimulatorProps) {
  const [isPlaying, setIsPlaying] = useState(true);
  const [timelineIndex, setTimelineIndex] = useState(2); // Start at index 2 (transition attack)
  const [playbackSpeed, setPlaybackSpeed] = useState<1 | 2 | 4>(1);
  const [logList, setLogList] = useState<TacticalLogEntry[]>(INITIAL_LOG_ENTRIES);

  const activeStep = SIMULATION_TIMELINE[timelineIndex];

  // Dynamic ticking interval to advance keys
  useEffect(() => {
    if (!isPlaying) return;

    // Calculate dynamic interval duration based on speed
    const baseDuration = 3000;
    const intervalTime = baseDuration / playbackSpeed;

    const timer = setInterval(() => {
      setTimelineIndex((prevIndex) => {
        const nextIndex = (prevIndex + 1) % SIMULATION_TIMELINE.length;
        
        // Append current step log dynamically as time moves forward!
        const step = SIMULATION_TIMELINE[nextIndex];
        if (step.logText) {
          const alreadyExists = logList.some(
            (log) => log.text === step.logText && log.time === step.timeLabel
          );
          if (!alreadyExists) {
            setLogList((prevLogs) => [
              {
                id: `sim-${Date.now()}`,
                text: step.logText || "",
                time: step.timeLabel,
                type: step.logType || "commentary",
                highlightLabel: step.logLabel,
              },
              ...prevLogs,
            ]);
          }
        }
        return nextIndex;
      });
    }, intervalTime);

    return () => clearInterval(timer);
  }, [isPlaying, playbackSpeed, logList]);

  // Jump to specific step from timeline progress click
  const handleTimelineClick = (index: number) => {
    setTimelineIndex(index);
    // Sync log list
    const step = SIMULATION_TIMELINE[index];
    if (step.logText) {
      setLogList((prevLogs) => [
        {
          id: `sim-click-${index}`,
          text: step.logText || "",
          time: step.timeLabel,
          type: step.logType || "commentary",
          highlightLabel: step.logLabel,
        },
        ...prevLogs.filter((l) => l.text !== step.logText),
      ]);
    }
  };

  const handleSkipNext = () => {
    setTimelineIndex((prev) => (prev + 1) % SIMULATION_TIMELINE.length);
  };

  const handleSkipPrevious = () => {
    setTimelineIndex((prev) => (prev - 1 + SIMULATION_TIMELINE.length) % SIMULATION_TIMELINE.length);
  };

  const handleResetLog = () => {
    setLogList(INITIAL_LOG_ENTRIES);
    setTimelineIndex(0);
  };

  return (
    <div className="flex flex-col gap-6" id="match-day-simulator">
      {/* Dynamic Match Scoreboard Panel */}
      <section className="w-full">
        <div className="glass-panel border border-slate-200 rounded-xl p-4 overflow-hidden relative bg-white shadow-sm">
          <div className="flex justify-between items-center mb-4">
            <div className="flex items-center gap-3">
              <span className="text-xl sm:text-2xl font-extrabold font-sans tracking-tight text-slate-950">ETX</span>
              <span className="text-indigo-600 font-extrabold text-xl sm:text-2xl tracking-tighter">
                {timelineIndex >= 4 ? "3 - 1" : "2 - 1"}
              </span>
              <span className="text-xl sm:text-2xl font-extrabold font-sans tracking-tight text-slate-500">MUN</span>
            </div>
            
            {/* Simulation Active Time */}
            <div className="text-indigo-600 font-mono text-xs sm:text-sm bg-indigo-50 px-3 py-1.5 rounded-full border border-indigo-150 font-bold animate-pulse">
              {activeStep.timeLabel}
            </div>
          </div>

          {/* Interactive Progress bar with Soccer Ball goals event markers */}
          <div className="relative h-2 bg-slate-100 rounded-full w-full mt-8 mb-2">
            {/* Completion fill bar */}
            <div 
              className="absolute left-0 top-0 h-full bg-indigo-600 rounded-full transition-all duration-1000 shadow-sm"
              style={{ width: `${(timelineIndex / (SIMULATION_TIMELINE.length - 1)) * 100}%` }}
            ></div>

            {/* Event Markers mapped along timeline (clickable) */}
            {SIMULATION_TIMELINE.map((step, idx) => {
              const isGoal = step.logType === "goal";
              const isEvent = idx === 1;
              const isHalf = idx === 3;
              return (
                <button
                  key={idx}
                  onClick={() => handleTimelineClick(idx)}
                  className={`absolute -top-6 -translate-x-1/2 flex flex-col items-center group cursor-pointer focus:outline-none`}
                  style={{ left: `${(idx / (SIMULATION_TIMELINE.length - 1)) * 100}%` }}
                >
                  {isGoal ? (
                    <span 
                      className={`text-sm ${idx <= timelineIndex ? "scale-110" : "opacity-40 filter grayscale"} transition-all`} 
                      title={`Goal at ${step.timeLabel}`}
                    >
                      ⚽
                    </span>
                  ) : isEvent ? (
                    <div 
                      className={`w-3.5 h-3.5 rounded bg-amber-500 border border-amber-600 shadow text-[8px] flex items-center justify-center font-bold text-white ${
                        idx <= timelineIndex ? "opacity-100" : "opacity-40"
                      }`}
                      title={`Yellow Card at ${step.timeLabel}`}
                    >
                      Y
                    </div>
                  ) : isHalf ? (
                    <span className="text-[10px] text-slate-500 font-mono font-bold">HT</span>
                  ) : (
                    <div className={`w-2.5 h-2.5 rounded-full border border-white bg-slate-200 ${idx <= timelineIndex ? "bg-indigo-600" : ""}`}></div>
                  )}
                  <div className="w-[1px] h-4 bg-slate-200 mt-1"></div>
                </button>
              );
            })}
          </div>

          <div className="flex justify-between text-[11px] font-mono text-on-surface-variant opacity-60 px-1 mt-1 font-bold">
            <span>0'</span>
            <span>45' (HT)</span>
            <span>90' (FT)</span>
          </div>
        </div>
      </section>

      {/* 2D Simulator map + Play Logs Board */}
      <section className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        
        {/* Animated Soccer Pitch Map */}
        <div className="lg:col-span-8 glass-panel border border-slate-700/50 rounded-xl relative overflow-hidden bg-[#0F172A] aspect-[4/3] flex flex-col justify-between p-4" id="sim-pitch-boundary">
          <div className="absolute inset-0 opacity-10 pointer-events-none">
            {/* Field markings lines */}
            <div className="absolute top-0 bottom-0 left-1/2 w-[2px] bg-white"></div>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 border-2 border-white rounded-full"></div>
            <div className="absolute left-0 top-1/2 -translate-y-1/2 w-32 h-[60%] border-2 border-white border-l-0"></div>
            <div className="absolute right-0 top-1/2 -translate-y-1/2 w-32 h-[60%] border-2 border-white border-r-0"></div>
          </div>

          {/* HUD Overlay details */}
          <div className="relative flex justify-between items-start z-10 pointer-events-none">
            <div className="bg-slate-900/90 px-3 py-2 rounded-xl border border-slate-750/50 backdrop-blur-md">
              <span className="text-[10px] font-mono text-slate-400 mb-1 uppercase block tracking-wider opacity-90 font-bold">PHASE</span>
              <p className="text-primary font-black text-xs sm:text-sm font-sans tracking-tight">{activeStep.phase}</p>
            </div>
            
            <div className="bg-slate-900/90 p-2.5 rounded-xl border border-slate-750/50 backdrop-blur-md flex gap-4">
              <div className="text-center">
                <p className="text-[10px] font-mono text-slate-400 opacity-90 tracking-wider font-bold">XG</p>
                <p className="font-mono text-xs text-primary font-black">{activeStep.xg.toFixed(2)}</p>
              </div>
              <div className="w-px bg-slate-700"></div>
              <div className="text-center">
                <p className="text-[10px] font-mono text-slate-400 opacity-90 tracking-wider font-bold">POSS</p>
                <p className="font-mono text-xs text-white font-black">{activeStep.possession}%</p>
              </div>
            </div>
          </div>

          {/* Active Player and Ball Nodes moving */}
          <div className="absolute inset-0 pointer-events-none z-0">
            {/* Simulated home players moving */}
            {activeStep.players.map((plyr) => {
              const staticPlayer = players.find((p) => p.id === plyr.id);
              const name = staticPlayer ? staticPlayer.name : "PLAYER";
              const num = staticPlayer ? staticPlayer.number : "8";
              
              return (
                <div
                  key={plyr.id}
                  style={{
                    left: `${plyr.x}%`,
                    top: `${plyr.y}%`,
                  }}
                  className="absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center transition-all duration-[1500ms] ease-out"
                >
                  <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center border-2 border-primary shadow-[0_0_12px_rgba(99,102,241,0.4)] font-sans font-extrabold text-xs text-slate-950">
                    {num}
                  </div>
                  <span className="text-[8.5px] font-mono font-bold text-white bg-slate-950/70 px-1 py-0.5 rounded uppercase mt-0.5 tracking-tighter">
                    {name}
                  </span>
                </div>
              );
            })}

            {/* Simulated opponent defending nodes */}
            <div className="absolute top-[28%] left-[45%] translate-x-1/2 flex flex-col items-center">
              <div className="w-8 h-8 rounded-full bg-slate-600 flex items-center justify-center border border-white text-xs font-black text-white">5</div>
              <span className="text-[8px] font-mono text-on-surface-variant bg-black/40 px-1 rounded uppercase tracking-tighter">MUN-B</span>
            </div>
            <div className="absolute top-[48%] left-[70%] translate-x-1/2 flex flex-col items-center">
              <div className="w-8 h-8 rounded-full bg-slate-600 flex items-center justify-center border border-white text-xs font-black text-white">6</div>
              <span className="text-[8px] font-mono text-on-surface-variant bg-black/40 px-1 rounded uppercase tracking-tighter">MUN-M</span>
            </div>

            {/* Ball Node sliding */}
            <div
              style={{
                left: `${activeStep.ball.x}%`,
                top: `${activeStep.ball.y}%`,
              }}
              className="absolute -translate-x-1/2 -translate-y-1/2 w-4 h-4 bg-[#d8e2ff] rounded-full shadow-[0_0_10px_rgba(99,102,241,0.5)] z-15 transition-all duration-[800ms] ease-in-out flex items-center justify-center border border-white"
            >
              <div className="w-2 h-2 bg-primary rounded-full"></div>
            </div>
          </div>

          <div className="h-4"></div>
        </div>

        {/* Live play logs list */}
        <div className="lg:col-span-4 flex flex-col gap-4">
          <div className="glass-panel border border-slate-200 rounded-xl p-4 flex-1 flex flex-col bg-white shadow-sm">
            <div className="flex justify-between items-center mb-4 border-b border-slate-100 pb-2">
              <h3 className="text-xs font-mono text-slate-800 font-bold uppercase tracking-widest">Tactical Play Log</h3>
              <button 
                onClick={handleResetLog}
                className="text-[10px] font-mono text-indigo-600 font-extrabold hover:underline"
              >
                Clear Log
              </button>
            </div>

            {/* Custom styled scrollable logs list */}
            <div className="space-y-4 overflow-y-auto max-h-[340px] flex-1 pr-1 custom-scrollbar">
              {logList.map((log) => {
                const isGoal = log.type === "goal";
                const isTactical = log.type === "tactical";
                const isCard = log.type === "card";
                
                return (
                  <div 
                    key={log.id} 
                    className={`flex gap-3 text-xs border-l-2 py-1.5 pl-3 transition-all rounded hover:bg-slate-50 ${
                      isGoal 
                        ? "border-indigo-600 bg-indigo-50/50 font-semibold text-slate-900" 
                        : isTactical 
                        ? "border-indigo-400 bg-indigo-50/10 text-slate-800" 
                        : "border-slate-200 text-slate-700"
                    }`}
                  >
                    <span className="text-indigo-600 font-mono font-black pt-0.5">{log.time}</span>
                    <div className="space-y-1 flex-1">
                      <p className="text-xs leading-relaxed text-slate-850 font-medium">{log.text}</p>
                      {log.highlightLabel && (
                        <span className={`inline-block text-[9px] font-mono font-bold tracking-wider px-1.5 py-0.25 rounded ${
                          isGoal 
                            ? "bg-indigo-600 text-white" 
                            : "bg-slate-100 text-indigo-705"
                        }`}>
                          {log.highlightLabel}
                        </span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Simulation Controls deck */}
          <div className="glass-panel border border-slate-200 rounded-xl p-4 bg-white shadow-sm animate-fade-in">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
              {/* Media Controls buttons */}
              <div className="flex items-center gap-3">
                <button 
                  onClick={handleSkipPrevious}
                  className="w-9 h-9 rounded-full bg-slate-55 border border-slate-200 hover:bg-slate-100 flex items-center justify-center text-slate-800 transition active:scale-95 cursor-pointer"
                  title="Previous Step"
                >
                  <SkipBack size={18} />
                </button>
                <button 
                  onClick={() => setIsPlaying(!isPlaying)}
                  className="w-11 h-11 rounded-full bg-indigo-600 text-white hover:scale-105 active:scale-90 transition shadow-lg shadow-indigo-600/20 flex items-center justify-center cursor-pointer"
                  title={isPlaying ? "Pause" : "Play"}
                >
                  {isPlaying ? <Pause size={18} fill="currentColor" /> : <Play size={18} fill="currentColor" />}
                </button>
                <button 
                  onClick={handleSkipNext}
                  className="w-9 h-9 rounded-full bg-slate-55 border border-slate-200 hover:bg-slate-100 flex items-center justify-center text-slate-800 transition active:scale-95 cursor-pointer"
                  title="Next Step"
                >
                  <SkipForward size={18} />
                </button>
              </div>

              {/* speed selectors */}
              <div className="flex bg-slate-100 rounded-xl p-0.5 border border-slate-200">
                {[1, 2, 4].map((speed) => (
                  <button
                    key={speed}
                    onClick={() => setPlaybackSpeed(speed as 1 | 2 | 4)}
                    className={`px-3 py-1.5 font-mono text-xs font-bold rounded-lg cursor-pointer transition-all ${
                      playbackSpeed === speed 
                        ? "bg-indigo-600 text-white shadow-sm animate-pulse-soft" 
                        : "text-slate-600 hover:text-slate-900"
                    }`}
                  >
                    {speed}X
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

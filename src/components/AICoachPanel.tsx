import { useState } from "react";
import { Player, TeamConfig, MatchStats } from "../types";
import { Sparkles, Brain, ArrowUpRight, CheckCircle } from "lucide-react";

interface AICoachPanelProps {
  players: Player[];
  config: TeamConfig;
  stats: MatchStats;
}

export default function AICoachPanel({ players, config, stats }: AICoachPanelProps) {
  const [loading, setLoading] = useState(false);
  const [hasLoaded, setHasLoaded] = useState(false);
  const [aiResponse, setAiResponse] = useState({
    advice: "The opposition's right-back is consistently caught out of position during transitions. Direct balls to the left winger have a 78% success rate in entering the final third because of their narrow-block shape.",
    insights: "• Overloading of half-spaces offers supreme passing options on the transition.\n• Direct line breaking feeds to the winger bypass wide midfielders.\n• Maintain high PPDA intensity to disrupt opposition's defensive setup.",
    exploitAction: "EXPLOIT NOW"
  });

  const queryAICoach = async () => {
    if (loading) return;
    setLoading(true);

    try {
      const response = await fetch("/api/ai/coach", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          formation: config.formation,
          players: players,
          teamName: config.name,
          opponentName: config.opponentName,
          strategy: config.strategy,
          stats: stats,
        }),
      });

      if (response.ok) {
        const data = await response.json();
        if (data.advice) {
          setAiResponse({
            advice: data.advice,
            insights: data.insights || "",
            exploitAction: data.exploitAction || "EXPLOIT GAP",
          });
          setHasLoaded(true);
        }
      }
    } catch (err) {
      console.error("AI Coach query error:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="md:col-span-2 glass-panel p-6 rounded-xl relative overflow-hidden group border border-slate-200 bg-white" id="ai-advisor-bento">
      <div className="relative z-10 flex flex-col justify-between h-full min-h-[220px]">
        <div>
          <div className="flex justify-between items-center mb-3">
            <div className="flex items-center gap-2">
              <span className="font-mono text-[10px] text-primary uppercase tracking-widest">
                {hasLoaded ? "Live AI Advisor Insight" : "Strategic Insight"}
              </span>
              {hasLoaded && (
                <div className="flex items-center gap-1 text-[8px] bg-primary/20 text-primary uppercase font-mono px-1.5 py-0.25 rounded">
                  <CheckCircle size={8} /> Live
                </div>
              )}
            </div>

            {/* Glowing ASK AI Coach button */}
            <button
              onClick={queryAICoach}
              disabled={loading}
              className={`text-[10px] font-mono tracking-widest uppercase flex items-center gap-1 px-2.5 py-1.5 rounded-full font-bold transition-all border ${
                loading
                  ? "bg-slate-50 border-slate-250 text-slate-400 cursor-not-allowed"
                  : "bg-indigo-50 border-indigo-200 text-indigo-600 hover:bg-indigo-100 cursor-pointer active:scale-95 shadow-sm"
              }`}
            >
              <Sparkles size={11} className={loading ? "animate-spin" : "animate-pulse"} />
              {loading ? "Analysing..." : "Live AI Advisor"}
            </button>
          </div>

          {loading ? (
            /* Shimmer Skeleton Loaders */
            <div className="space-y-3 py-2 animate-pulse">
              <div className="h-6 bg-slate-200 rounded w-2/3"></div>
              <div className="space-y-2">
                <div className="h-3.5 bg-slate-100 rounded w-full"></div>
                <div className="h-3.5 bg-slate-100 rounded w-5/6"></div>
                <div className="h-3.5 bg-slate-100 rounded w-4/5"></div>
              </div>
            </div>
          ) : (
            <>
              <h5 className="text-[20px] font-extrabold text-[#0F172A] tracking-tight mt-2 mb-3 leading-snug font-sans">
                {hasLoaded ? "Tailored Team Critique" : "Left-Half Space Vulnerability"}
              </h5>
              
              <div className="text-slate-650 font-sans text-sm leading-relaxed space-y-3 mb-4">
                <p>{aiResponse.advice}</p>
                
                {hasLoaded && aiResponse.insights && (
                  <div className="bg-indigo-50/40 border border-indigo-100 p-4 rounded-xl text-xs font-mono space-y-1.5 mt-3 text-indigo-950 transition-all leading-normal">
                    {aiResponse.insights.split("\n").map((insight, idx) => (
                      <p key={idx}>{insight}</p>
                    ))}
                  </div>
                )}
              </div>
            </>
          )}
        </div>

        {/* Action Button */}
        <div className="mt-4 flex items-center justify-between gap-4">
          <button
            onClick={() => {
              console.log("Actioning simulated state shift based on tactical critique.");
            }}
            className="bg-indigo-600 text-white hover:bg-slate-900 px-4 py-2.5 rounded-xl text-[11px] font-mono font-bold active:scale-95 transition-all shadow-md shadow-indigo-600/10 cursor-pointer flex items-center gap-1.5"
          >
            {aiResponse.exploitAction}
            <ArrowUpRight size={12} strokeWidth={2.5} />
          </button>
          
          <span className="text-[10px] font-mono text-on-surface-variant tracking-tighter opacity-50">
            Powered by Gemini 3.5 Flash
          </span>
        </div>
      </div>

      {/* Decorative vector background orb */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 blur-3xl rounded-full -mr-16 -mt-16 group-hover:bg-primary/10 transition-all duration-700 pointer-events-none"></div>
    </div>
  );
}

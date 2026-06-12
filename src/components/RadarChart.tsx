import { useState, useEffect } from "react";
import { MatchStats } from "../types";

interface RadarChartProps {
  stats: MatchStats;
  onStatsChange?: (updated: MatchStats) => void;
}

export default function RadarChart({ stats, onStatsChange }: RadarChartProps) {
  // We can maintain localized attributes that correspond to the strategy settings
  const [attributes, setAttributes] = useState({
    attack: 85,
    creativity: 80,
    transition: 75,
    defense: 84,
    strength: 70,
    pressing: 90,
  });

  // Sync state with strategy changes
  useEffect(() => {
    if (stats) {
      // Scale attributes slightly based on the team's selected tactical stats
      const baseMap = {
        possession: stats.possession,
        xg: stats.xg,
        ppda: stats.ppda,
        fieldTilt: stats.fieldTilt,
      };
      
      setAttributes({
        attack: Math.min(100, Math.max(30, Math.round(baseMap.xg * 35))),
        creativity: Math.min(100, Math.max(30, Math.round(baseMap.possession * 1.15))),
        transition: Math.min(100, Math.max(30, Math.round(baseMap.fieldTilt * 1.05))),
        defense: Math.min(100, Math.max(30, Math.round(100 - baseMap.ppda * 3))),
        strength: Math.min(100, Math.max(30, Math.round(baseMap.fieldTilt * 0.95))),
        pressing: Math.min(100, Math.max(30, Math.round(200 - baseMap.ppda * 12))),
      });
    }
  }, [stats]);

  const handleAttributeChange = (key: keyof typeof attributes, val: number) => {
    const updatedAttrs = { ...attributes, [key]: val };
    setAttributes(updatedAttrs);

    // Recalculate Overall Efficiency
    if (onStatsChange && stats) {
      const average = Math.round(
        (updatedAttrs.attack +
          updatedAttrs.creativity +
          updatedAttrs.transition +
          updatedAttrs.defense +
          updatedAttrs.strength +
          updatedAttrs.pressing) /
          6
      );
      onStatsChange({
        ...stats,
        efficiency: average,
      });
    }
  };

  // Center is (150, 150), outer radius is 100
  const cx = 150;
  const cy = 150;
  const radius = 100;

  // Compute coordinate mapping
  const getCoordinates = (
    attVal: number,
    creVal: number,
    traVal: number,
    defVal: number,
    strVal: number,
    preVal: number
  ) => {
    // scale to 0-1 range
    const a = attVal / 100;
    const c = creVal / 100;
    const t = traVal / 100;
    const d = defVal / 100;
    const s = strVal / 100;
    const p = preVal / 100;

    // Angles
    // Attack: -Math.PI / 2
    // Creativity: -Math.PI / 6
    // Transition: Math.PI / 6
    // Defense: Math.PI / 2
    // Strength: 5 * Math.PI / 6
    // Pressing: 7 * Math.PI / 6
    const p0 = { x: cx, y: cy - a * radius };
    const p1 = { x: cx + c * radius * 0.866, y: cy - c * radius * 0.5 };
    const p2 = { x: cx + t * radius * 0.866, y: cy + t * radius * 0.5 };
    const p3 = { x: cx, y: cy + d * radius };
    const p4 = { x: cx - s * radius * 0.866, y: cy + s * radius * 0.5 };
    const p5 = { x: cx - p * radius * 0.866, y: cy - p * radius * 0.5 };

    return `${p0.x},${p0.y} ${p1.x},${p1.y} ${p2.x},${p2.y} ${p3.x},${p3.y} ${p4.x},${p4.y} ${p5.x},${p5.y}`;
  };

  const pointsString = getCoordinates(
    attributes.attack,
    attributes.creativity,
    attributes.transition,
    attributes.defense,
    attributes.strength,
    attributes.pressing
  );

  // Background Hex boundaries values 33%, 66%, 100%
  const bgHexOuter = getCoordinates(100, 100, 100, 100, 100, 100);
  const bgHexMid = getCoordinates(66, 66, 66, 66, 66, 66);
  const bgHexInner = getCoordinates(33, 33, 33, 33, 33, 33);

  return (
    <div className="glass-panel rounded-xl p-6 flex flex-col justify-between" id="strength-analyzer-section">
      <div>
        <div className="flex justify-between items-center mb-6">
          <h3 className="font-label-caps text-xs text-on-surface-variant uppercase tracking-widest">Tactical Strength Analyzer</h3>
          <span className="text-[10px] text-primary bg-primary/10 px-2 py-0.5 rounded-full font-mono uppercase">Interactive Pitch</span>
        </div>
        
        {/* Radar Diagram Container */}
        <div className="relative w-full aspect-square flex items-center justify-center py-4">
          <svg className="w-full h-full max-w-[280px] aspect-square drop-shadow-[0_4px_20px_rgba(99,102,241,0.08)]" viewBox="0 0 300 300">
            {/* Background Grid Lines */}
            <polygon points={bgHexOuter} className="fill-none stroke-slate-200 stroke-1" />
            <polygon points={bgHexMid} className="fill-none stroke-slate-100 stroke-1" />
            <polygon points={bgHexInner} className="fill-none stroke-slate-100 stroke-1" />

            {/* Axes Lines */}
            <line x1={cx} y1={cy} x2={cx} y2={cy - radius} className="stroke-slate-200 stroke-[0.75]" />
            <line x1={cx} y1={cy} x2={cx + radius * 0.866} y2={cy - radius * 0.5} className="stroke-slate-200 stroke-[0.75]" />
            <line x1={cx} y1={cy} x2={cx + radius * 0.866} y2={cy + radius * 0.5} className="stroke-slate-200 stroke-[0.75]" />
            <line x1={cx} y1={cy} x2={cx} y2={cy + radius} className="stroke-slate-200 stroke-[0.75]" />
            <line x1={cx} y1={cy} x2={cx - radius * 0.866} y2={cy + radius * 0.5} className="stroke-slate-200 stroke-[0.75]" />
            <line x1={cx} y1={cy} x2={cx - radius * 0.866} y2={cy - radius * 0.5} className="stroke-slate-200 stroke-[0.75]" />

            {/* Polygon Area displaying team performance */}
            <polygon
              points={pointsString}
              className="fill-primary/10 stroke-primary stroke-2 transition-all duration-500 ease-out"
            />

            {/* Visual Point Anchors */}
            {/* Top Attack */}
            <circle cx={cx} cy={cy - (attributes.attack / 100) * radius} r="4" className="fill-primary stroke-white stroke-2 cursor-pointer" />
            {/* Front Right Creativity */}
            <circle cx={cx + (attributes.creativity / 100) * radius * 0.866} cy={cy - (attributes.creativity / 100) * radius * 0.5} r="4" className="fill-primary stroke-white stroke-2 cursor-pointer" />
            {/* Close Right Transition */}
            <circle cx={cx + (attributes.transition / 100) * radius * 0.866} cy={cy + (attributes.transition / 100) * radius * 0.5} r="4" className="fill-primary stroke-white stroke-2 cursor-pointer" />
            {/* Bottom Defense */}
            <circle cx={cx} cy={cy + (attributes.defense / 100) * radius} r="4" className="fill-primary stroke-white stroke-2 cursor-pointer" />
            {/* Close Left Strength */}
            <circle cx={cx - (attributes.strength / 100) * radius * 0.866} cy={cy + (attributes.strength / 100) * radius * 0.5} r="4" className="fill-primary stroke-white stroke-2 cursor-pointer" />
            {/* Front Left Pressing */}
            <circle cx={cx - (attributes.pressing / 100) * radius * 0.866} cy={cy - (attributes.pressing / 100) * radius * 0.5} r="4" className="fill-primary stroke-white stroke-2 cursor-pointer" />
          </svg>

          {/* Absolute Outer Labels */}
          <div className="absolute top-1 font-mono text-[10px] text-primary tracking-widest">ATTACK</div>
          <div className="absolute top-1/4 -right-1 font-mono text-[10px] text-on-surface-variant">CREATIVITY</div>
          <div className="absolute bottom-1/4 -right-1 font-mono text-[10px] text-on-surface-variant">TRANSITION</div>
          <div className="absolute bottom-1 font-mono text-[10px] text-on-surface-variant">DEFENSE</div>
          <div className="absolute bottom-1/4 -left-1 font-mono text-[10px] text-on-surface-variant">STRENGTH</div>
          <div className="absolute top-1/4 -left-1 font-mono text-[10px] text-on-surface-variant">PRESSING</div>
        </div>
      </div>

      {/* Adjusters panel for stats */}
      <div className="mt-4 space-y-3">
        <hr className="border-slate-200/60 my-4" />
        <div className="grid grid-cols-2 gap-3 mb-4">
          <div className="space-y-1">
            <span className="text-[10px] font-mono text-on-surface-variant uppercase block">ATTACK</span>
            <input
              type="range"
              min="30"
              max="100"
              value={attributes.attack}
              onChange={(e) => handleAttributeChange("attack", parseInt(e.target.value))}
              className="w-full h-1 bg-surface-container rounded-lg appearance-none cursor-pointer accent-primary"
            />
          </div>
          <div className="space-y-1">
            <span className="text-[10px] font-mono text-on-surface-variant uppercase block">DEFENSE</span>
            <input
              type="range"
              min="30"
              max="100"
              value={attributes.defense}
              onChange={(e) => handleAttributeChange("defense", parseInt(e.target.value))}
              className="w-full h-1 bg-surface-container rounded-lg appearance-none cursor-pointer accent-primary"
            />
          </div>
          <div className="space-y-1">
            <span className="text-[10px] font-mono text-on-surface-variant uppercase block">PRESSING</span>
            <input
              type="range"
              min="30"
              max="100"
              value={attributes.pressing}
              onChange={(e) => handleAttributeChange("pressing", parseInt(e.target.value))}
              className="w-full h-1 bg-surface-container rounded-lg appearance-none cursor-pointer accent-primary"
            />
          </div>
          <div className="space-y-1">
            <span className="text-[10px] font-mono text-on-surface-variant uppercase block">CREATIVITY</span>
            <input
              type="range"
              min="30"
              max="100"
              value={attributes.creativity}
              onChange={(e) => handleAttributeChange("creativity", parseInt(e.target.value))}
              className="w-full h-1 bg-surface-container rounded-lg appearance-none cursor-pointer accent-primary"
            />
          </div>
        </div>

        <div className="flex justify-between items-center bg-slate-50 p-3 rounded-xl border border-slate-200/60">
          <span className="text-on-surface-variant font-mono text-xs">Overall Efficiency</span>
          <span className="text-primary font-bold text-lg">{stats.efficiency}%</span>
        </div>
        <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
          <div
            className="bg-primary h-full transition-all duration-500 ease-out shadow-[0_0_8px_rgba(99,102,241,0.3)]"
            style={{ width: `${stats.efficiency}%` }}
          ></div>
        </div>
      </div>
    </div>
  );
}

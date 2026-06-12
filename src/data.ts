import { Player, Formation, Strategy, TacticalLogEntry, MatchStats } from "./types";

// Default Bayern/LFC hybrid squad shown in the mockups
export const DEFAULT_PLAYERS: Player[] = [
  { id: "p1", name: "ALISSON", number: 1, role: "Sweeper Keeper (Su)", team: "home", x: 50, y: 88, passingFrequency: 85 },
  { id: "p2", name: "VIRGIL", number: 4, role: "Ball Playing Defender (De)", team: "home", x: 30, y: 72, passingFrequency: 60 },
  { id: "p3", name: "IBOU", number: 5, role: "No-Nonsense Defender (De)", team: "home", x: 70, y: 72, passingFrequency: 50 },
  { id: "p4", name: "DAVIES", number: 19, role: "Wing Back (At)", team: "home", x: 15, y: 64, passingFrequency: 45 },
  { id: "p5", name: "LAIMER", number: 27, role: "Full Back (De)", team: "home", x: 85, y: 64, passingFrequency: 40 },
  { id: "p6", name: "KIMMICH", number: 6, role: "Deep Lying Playmaker", team: "home", x: 35, y: 48, passingFrequency: 95 },
  { id: "p7", name: "GORETZKA", number: 8, role: "Box To Box Midfielder", team: "home", x: 50, y: 45, passingFrequency: 75 },
  { id: "p8", name: "MUSIALA", number: 42, role: "Advanced Playmaker (At)", team: "home", x: 75, y: 44, passingFrequency: 80 },
  { id: "p9", name: "SANE", number: 10, role: "Inside Forward (Su)", team: "home", x: 18, y: 22, passingFrequency: 30 },
  { id: "p10", name: "KANE", number: 9, role: "Complete Forward (At)", team: "home", x: 50, y: 18, passingFrequency: 25 },
  { id: "p11", name: "SALAH", number: 11, role: "Inverted Winger (At)", team: "home", x: 82, y: 22, passingFrequency: 70 }
];

export const OPPONENT_DEFAULT_PLAYERS: Player[] = [
  { id: "opp1", name: "NEUER", number: 12, role: "Goalkeeper", team: "away", x: 50, y: 10 },
  { id: "opp2", name: "DE LIGT", number: 4, role: "Defender", team: "away", x: 35, y: 28 },
  { id: "opp3", name: "DIER", number: 15, role: "Defender", team: "away", x: 65, y: 28 },
  { id: "opp4", name: "MAZRAOUI", number: 40, role: "Midfielder", team: "away", x: 50, y: 42 },
  { id: "opp5", name: "MUELLER", number: 25, role: "Striker", team: "away", x: 50, y: 55 }
];

// Coordinate presets for home team formations (percentages of width/height)
export const FORMATION_COORDINATES: Record<Formation, { x: number; y: number }[]> = {
  "433": [
    { x: 50, y: 88 }, // GK
    { x: 32, y: 72 }, // LCB
    { x: 68, y: 72 }, // RCB
    { x: 15, y: 62 }, // LB
    { x: 85, y: 62 }, // RB
    { x: 30, y: 48 }, // CDM (Kimmich)
    { x: 50, y: 46 }, // CM (Goretzka)
    { x: 70, y: 48 }, // RCM (MacAllister / Musiala)
    { x: 18, y: 24 }, // LW
    { x: 50, y: 16 }, // ST
    { x: 82, y: 24 }  // RW
  ],
  "4231": [
    { x: 50, y: 88 }, // GK
    { x: 32, y: 72 }, // LCB
    { x: 68, y: 72 }, // RCB
    { x: 15, y: 60 }, // LB
    { x: 85, y: 60 }, // RB
    { x: 38, y: 56 }, // LDM
    { x: 62, y: 56 }, // RDM
    { x: 50, y: 40 }, // CAM
    { x: 16, y: 28 }, // LM
    { x: 50, y: 16 }, // ST
    { x: 84, y: 28 }  // RM
  ],
  "352": [
    { x: 50, y: 88 }, // GK
    { x: 28, y: 72 }, // LCB
    { x: 50, y: 74 }, // CB
    { x: 72, y: 72 }, // RCB
    { x: 12, y: 48 }, // LWB
    { x: 88, y: 48 }, // RWB
    { x: 35, y: 42 }, // LCM
    { x: 50, y: 44 }, // CM
    { x: 65, y: 42 }, // RCM
    { x: 42, y: 18 }, // LS
    { x: 58, y: 18 }  // RS
  ],
  "532": [
    { x: 50, y: 88 }, // GK
    { x: 12, y: 65 }, // LWB
    { x: 30, y: 74 }, // LCB
    { x: 50, y: 74 }, // CB
    { x: 70, y: 74 }, // RCB
    { x: 88, y: 65 }, // RWB
    { x: 32, y: 48 }, // LCM
    { x: 50, y: 46 }, // CM
    { x: 68, y: 48 }, // RCM
    { x: 40, y: 18 }, // LS
    { x: 60, y: 18 }  // RS
  ]
};

export const STRATEGY_STATS: Record<Strategy, MatchStats> = {
  "Gegenpressing": {
    possession: 62,
    xg: 2.41,
    openPlayXg: 1.85,
    setPieceXg: 0.56,
    ppda: 8.4,
    fieldTilt: 74.2,
    efficiency: 84
  },
  "Tiki Taka": {
    possession: 71,
    xg: 1.95,
    openPlayXg: 1.62,
    setPieceXg: 0.33,
    ppda: 9.8,
    fieldTilt: 78.5,
    efficiency: 89
  },
  "Counter Attack": {
    possession: 41,
    xg: 2.15,
    openPlayXg: 1.90,
    setPieceXg: 0.25,
    ppda: 14.2,
    fieldTilt: 48.0,
    efficiency: 78
  },
  "Low Block": {
    possession: 34,
    xg: 0.95,
    openPlayXg: 0.45,
    setPieceXg: 0.50,
    ppda: 18.6,
    fieldTilt: 31.2,
    efficiency: 92
  }
};

export const INITIAL_LOG_ENTRIES: TacticalLogEntry[] = [
  {
    id: "l1",
    time: "64:10",
    text: "K. De Bruyne identifies vertical gap in Mun-RCM space.",
    type: "tactical",
    highlightLabel: "INFILTRATING RUN"
  },
  {
    id: "l2",
    time: "63:45",
    text: "Elite Tactics recycling possession in defensive third.",
    type: "commentary"
  },
  {
    id: "l4",
    time: "62:22",
    text: "GOAL! Vertical passing sequence completed by Haaland.",
    type: "goal",
    highlightLabel: "XG 0.45 CREATED"
  },
  {
    id: "l5",
    time: "60:00",
    text: "Match restart. Tactical adjustment: Higher defensive line.",
    type: "tactical"
  },
  {
    id: "l6",
    time: "58:15",
    text: "Opposition tactical shift: Switched to 4-4-2 Low Block.",
    type: "tactical"
  }
];

// Simulator dynamic steps for the 2D Simulator map
export interface SimStep {
  timeOffset: number; // seconds into simulation loop
  timeLabel: string; // "64:12" style
  ball: { x: number; y: number }; // Ball coordinates
  players: { id: string; x: number; y: number }[]; // Player movements
  phase: string;
  xg: number;
  possession: number;
  logText?: string;
  logLabel?: string;
  logType?: "event" | "goal" | "card" | "tactical" | "commentary";
}

export const SIMULATION_TIMELINE: SimStep[] = [
  {
    timeOffset: 0,
    timeLabel: "64:12",
    phase: "BUILD-UP FROM DEEP",
    xg: 1.84,
    possession: 54,
    ball: { x: 30, y: 72 }, // Near Virgil
    players: [
      { id: "p2", x: 30, y: 72 }, // Virgil
      { id: "p1", x: 50, y: 88 }, // Alisson
      { id: "p6", x: 35, y: 58 }, // Kimmich drop deep
      { id: "p10", x: 50, y: 22 } // Kane ST
    ],
    logText: "Alisson restarts play short to Virgil. Building up from defensive lines.",
    logType: "commentary"
  },
  {
    timeOffset: 3,
    timeLabel: "64:18",
    phase: "BUILD-UP ACTIVE",
    xg: 1.84,
    possession: 56,
    ball: { x: 35, y: 55 }, // Pass to Kimmich
    players: [
      { id: "p2", x: 32, y: 68 },
      { id: "p6", x: 35, y: 55 }, // Kimmich receives
      { id: "p7", x: 52, y: 44 }, // CM adjusts
      { id: "p8", x: 72, y: 40 }  // Musiala prepares run
    ],
    logText: "Virgil executes a crisp line-breaking pass to Kimmich in midfield.",
    logType: "tactical",
    logLabel: "LINE BREAKING PASS"
  },
  {
    timeOffset: 6,
    timeLabel: "64:24",
    phase: "TRANSITION ATTACK",
    xg: 1.98,
    possession: 58,
    ball: { x: 75, y: 40 }, // Pass to Musiala
    players: [
      { id: "p6", x: 40, y: 50 },
      { id: "p8", x: 75, y: 40 }, // Musiala turns
      { id: "p11", x: 84, y: 16 } // Salah racing down right and inside
    ],
    logText: "Kimmich turns quickly and spreads play to Musiala who drifts key transition space.",
    logType: "tactical",
    logLabel: "DRIFTING IN HALF-SPACE"
  },
  {
    timeOffset: 9,
    timeLabel: "64:30",
    phase: "FINAL THIRD PENETRATION",
    xg: 2.12,
    possession: 61,
    ball: { x: 84, y: 16 }, // Cross to Salah
    players: [
      { id: "p8", x: 70, y: 32 },
      { id: "p11", x: 84, y: 16 }, // Salah drives in box
      { id: "p10", x: 48, y: 12 }  // Kane attacking near post
    ],
    logText: "Musiala releases a beautiful vertical through ball into Salah on the right flank.",
    logType: "commentary"
  },
  {
    timeOffset: 12,
    timeLabel: "64:36",
    phase: "SHOT ATTEMPT",
    xg: 2.38,
    possession: 62,
    ball: { x: 48, y: 12 }, // Cut back to Kane
    players: [
      { id: "p11", x: 74, y: 15 },
      { id: "p10", x: 48, y: 12 } // Kane first time shot
    ],
    logText: "Salah cuts back dynamically to Kane. Kane shoots first time into the bottom corner!",
    logType: "goal",
    logLabel: "GOAL! HARMONIOUS ATTACK SECURED"
  },
  {
    timeOffset: 15,
    timeLabel: "64:45",
    phase: "TACTICAL RESET",
    xg: 2.38,
    possession: 62,
    ball: { x: 50, y: 50 }, // Ball back to center circle
    players: [
      { id: "p10", x: 50, y: 50 },
      { id: "p11", x: 80, y: 25 },
      { id: "p6", x: 35, y: 48 }
    ],
    logText: "Goal confirmed after a quick VAR check. Elite Tactics steps up pressure lines.",
    logType: "commentary"
  }
];

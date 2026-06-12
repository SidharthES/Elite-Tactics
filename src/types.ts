export interface Player {
  id: string; // unique ID
  name: string; // Alisson, Kane, Neuer etc.
  number: number; // shirt number
  role: string; // e.g., "Inverted Winger (At)", "Deep Lying Playmaker"
  team: "home" | "away"; // ETX (home) vs MUN (opponent)
  x: number; // percentage width of pitch (0-100)
  y: number; // percentage height of pitch (0-100)
  initialX?: number; // fallback position
  initialY?: number;
  passingFrequency?: number; // representation for connection stroke weight
}

export interface TacticalLogEntry {
  id: string;
  time: string; // "64:10", "62:22" etc.
  text: string; // log text description
  type: "event" | "goal" | "card" | "tactical" | "commentary";
  highlightLabel?: string; // "INFILTRATING RUN", "XG 0.45 CREATED"
}

export type Formation = "433" | "4231" | "352" | "532";

export type Strategy = "Gegenpressing" | "Tiki Taka" | "Counter Attack" | "Low Block";

export interface MatchStats {
  possession: number; // e.g. 62
  xg: number; // e.g. 2.41
  openPlayXg: number; // e.g. 1.85
  setPieceXg: number; // e.g. 0.56
  ppda: number; // e.g. 8.4
  fieldTilt: number; // e.g. 74.2
  efficiency: number; // e.g. 84
}

export interface TeamConfig {
  name: string;
  opponentName: string;
  color: string; // hex
  opponentColor: string; // hex
  formation: Formation;
  strategy: Strategy;
}

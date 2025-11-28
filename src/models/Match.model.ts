import mongoose, { Schema, Document, Model } from "mongoose";

export type MatchStatus = "waiting" | "in_progress" | "finished" | "cancelled";

export interface IMatchPlayer {
  playerId: mongoose.Types.ObjectId;
  username: string;

  characterId: mongoose.Types.ObjectId;
  team: number; // 0 o 1 (para PvP)

  stats: {
    kills: number;
    deaths: number;
    assists: number;
    damageDone: number;
    damageTaken: number;
    healingDone: number;
  };

  result?: "win" | "loss" | "draw";
}

export interface IMatchEvent {
  timestamp: number;        // ms desde inicio
  type: string;             // "kill" | "ability" | "death" | "hit"
  data: any;                // flexible
}

export interface ISnapshot {
  timestamp: number;
  state: any; // guarda el estado serializado del servidor para replays
}

export interface IMatch extends Document {
  mode: string;             // "1v1", "2v2", "arena", etc.
  status: MatchStatus;

  players: IMatchPlayer[];

  winnerTeam?: number;
  duration: number;         // en ms

  events: IMatchEvent[];
  snapshots: ISnapshot[];   // opcional (pesado pero útil)

  createdAt: Date;
  updatedAt: Date;
}

const MatchPlayerSchema = new Schema<IMatchPlayer>(
  {
    playerId: { type: Schema.Types.ObjectId, ref: "Player", required: true },
    username: { type: String, required: true },

    characterId: { type: Schema.Types.ObjectId, ref: "Character", required: true },

    team: { type: Number, default: 0 },

    stats: {
      kills: { type: Number, default: 0 },
      deaths: { type: Number, default: 0 },
      assists: { type: Number, default: 0 },
      damageDone: { type: Number, default: 0 },
      damageTaken: { type: Number, default: 0 },
      healingDone: { type: Number, default: 0 },
    },

    result: {
      type: String,
      enum: ["win", "loss", "draw"],
    },
  },
  { _id: false }
);

const MatchEventSchema = new Schema<IMatchEvent>(
  {
    timestamp: Number,
    type: String,
    data: Schema.Types.Mixed,
  },
  { _id: false }
);

const SnapshotSchema = new Schema<ISnapshot>(
  {
    timestamp: Number,
    state: Schema.Types.Mixed,
  },
  { _id: false }
);

const MatchSchema = new Schema<IMatch>(
  {
    mode: { type: String, default: "1v1" },

    status: {
      type: String,
      enum: ["waiting", "in_progress", "finished", "cancelled"],
      default: "waiting",
    },

    players: [MatchPlayerSchema],

    winnerTeam: { type: Number },

    duration: { type: Number, default: 0 },

    events: [MatchEventSchema],

    snapshots: [SnapshotSchema], // podéis desactivarlo si no querés replays
  },
  { timestamps: true }
);

export const Match: Model<IMatch> =
  mongoose.models.Match || mongoose.model<IMatch>("Match", MatchSchema);

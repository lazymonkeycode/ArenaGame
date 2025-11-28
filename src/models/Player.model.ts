import mongoose, { Schema, Document, Model } from "mongoose";
import { User } from "./User.model";

export interface IPlayer extends Document {
  user: mongoose.Types.ObjectId | typeof User;

  displayName: string;
  avatar?: string;

  elo: number;
  level: number;
  xp: number;

  stats: {
    matchesPlayed: number;
    wins: number;
    losses: number;
    kills: number;
    deaths: number;
    assists: number;
  };

  characters: {
    characterId: string;
    level: number;
    xp: number;
    skills: Record<string, number>;
  }[];

  inventory: {
    itemId: string;
    quantity: number;
  }[];

  settings: {
    sensitivity: number;
    audioVolume: number;
    language: string;
  };

  createdAt: Date;
  updatedAt: Date;
}

const PlayerSchema = new Schema<IPlayer>(
  {
    user: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
      unique: true, // Un Player por usuario
    },

    displayName: {
      type: String,
      required: true,
      minlength: 2,
      maxlength: 20,
    },

    avatar: {
      type: String,
    },

    elo: {
      type: Number,
      default: 1000,
    },

    level: {
      type: Number,
      default: 1,
    },

    xp: {
      type: Number,
      default: 0,
    },

    stats: {
      matchesPlayed: { type: Number, default: 0 },
      wins: { type: Number, default: 0 },
      losses: { type: Number, default: 0 },
      kills: { type: Number, default: 0 },
      deaths: { type: Number, default: 0 },
      assists: { type: Number, default: 0 },
    },

    characters: [
      {
        characterId: { type: String, required: true },
        level: { type: Number, default: 1 },
        xp: { type: Number, default: 0 },
        skills: { type: Object, default: {} },
      },
    ],

    inventory: [
      {
        itemId: { type: String, required: true },
        quantity: { type: Number, default: 1 },
      },
    ],

    settings: {
      sensitivity: { type: Number, default: 1.0 },
      audioVolume: { type: Number, default: 0.8 },
      language: { type: String, default: "es" },
    },
  },
  { timestamps: true }
);

export const Player: Model<IPlayer> =
  mongoose.models.Player || mongoose.model<IPlayer>("Player", PlayerSchema);

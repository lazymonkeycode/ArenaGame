import mongoose, { Schema, Document, Model } from "mongoose";

export type CharacterClass =
  | "warrior"
  | "mage"
  | "assassin"
  | "tank"
  | "support"
  | "ranger";

export interface ICharacter extends Document {
  name: string;
  description: string;
  class: CharacterClass;
  rarity: "common" | "rare" | "epic" | "legendary";

  baseStats: {
    hp: number;
    attack: number;
    defense: number;
    speed: number;
    critChance: number;   // 0–1
    critDamage: number;   // multiplicador ej: 1.5 = +50%
  };

  abilities: {
    abilityId: string;
    name: string;
    description: string;
    cooldown: number;
    type: "active" | "passive";
    damage?: number;
    heal?: number;
    effects?: string[];
  }[];

  scaling: {
    hpPerLevel: number;
    attackPerLevel: number;
    defensePerLevel: number;
    speedPerLevel: number;
  };

  icon?: string;
  modelId?: string;

  createdAt: Date;
  updatedAt: Date;
}

const CharacterSchema = new Schema<ICharacter>(
  {
    name: {
      type: String,
      required: true,
      unique: true,
      minlength: 2,
      maxlength: 40,
    },

    description: {
      type: String,
      default: "",
    },

    class: {
      type: String,
      enum: ["warrior", "mage", "assassin", "tank", "support", "ranger"],
      required: true,
    },

    rarity: {
      type: String,
      enum: ["common", "rare", "epic", "legendary"],
      default: "common",
    },

    baseStats: {
      hp: { type: Number, default: 100 },
      attack: { type: Number, default: 10 },
      defense: { type: Number, default: 5 },
      speed: { type: Number, default: 1 },
      critChance: { type: Number, default: 0.05 },
      critDamage: { type: Number, default: 1.5 },
    },

    abilities: [
      {
        abilityId: { type: String, required: true },
        name: { type: String, required: true },
        description: { type: String, default: "" },
        cooldown: { type: Number, default: 1 },
        type: { type: String, enum: ["active", "passive"], required: true },
        damage: { type: Number },
        heal: { type: Number },
        effects: { type: [String], default: [] },
      },
    ],

    scaling: {
      hpPerLevel: { type: Number, default: 10 },
      attackPerLevel: { type: Number, default: 2 },
      defensePerLevel: { type: Number, default: 1 },
      speedPerLevel: { type: Number, default: 0.01 },
    },

    icon: {
      type: String,
    },

    modelId: {
      type: String, // por ejemplo para glTF o assets
    },
  },
  { timestamps: true }
);

export const Character: Model<ICharacter> =
  mongoose.models.Character ||
  mongoose.model<ICharacter>("Character", CharacterSchema);

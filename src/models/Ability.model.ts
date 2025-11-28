import mongoose, { Schema, Document, Model } from "mongoose";

export type AbilityType = "active" | "passive";
export type DamageType = "physical" | "magical" | "true";

export interface IAbility extends Document {
  abilityId: string;
  name: string;
  description: string;

  type: AbilityType;
  cooldown: number;

  damage?: {
    amount: number;
    type: DamageType;
    scalingStat?: "attack" | "magic" | "speed";
    scalingRatio?: number; // ej: 0.4 = 40% del stat
  };

  heal?: {
    amount: number;
    scalingStat?: "attack" | "magic";
    scalingRatio?: number;
  };

  effects: {
    effectId: string;
    type: "stun" | "slow" | "root" | "bleed" | "shield" | "buff" | "debuff";
    duration: number; // segundos
    magnitude?: number;
  }[];

  icon?: string;
  createdAt: Date;
  updatedAt: Date;
}

const AbilitySchema = new Schema<IAbility>(
  {
    abilityId: { type: String, required: true, unique: true },

    name: { type: String, required: true, minlength: 2, maxlength: 40 },

    description: { type: String, default: "" },

    type: {
      type: String,
      enum: ["active", "passive"],
      required: true,
    },

    cooldown: { type: Number, default: 1 },

    damage: {
      amount: Number,
      type: { type: String, enum: ["physical", "magical", "true"] },
      scalingStat: { type: String },
      scalingRatio: { type: Number },
    },

    heal: {
      amount: Number,
      scalingStat: { type: String },
      scalingRatio: { type: Number },
    },

    effects: [
      {
        effectId: String,
        type: {
          type: String,
          enum: [
            "stun",
            "slow",
            "root",
            "bleed",
            "shield",
            "buff",
            "debuff",
          ],
        },
        duration: Number,
        magnitude: Number,
      },
    ],

    icon: String,
  },
  { timestamps: true }
);

export const Ability: Model<IAbility> =
  mongoose.models.Ability ||
  mongoose.model<IAbility>("Ability", AbilitySchema);

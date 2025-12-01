import { Schema, model } from "mongoose";

const UserSchema = new Schema({
  email: { type: String, required: true, unique: true, lowercase: true },
  username: { type: String, required: true, unique: true },
  passwordHash: { type: String, required: true },

  // Verificación de email
  emailVerified: { type: Boolean, default: false },
  verificationToken: { type: String, default: null },
  verificationTokenExpires: { type: Date, default: null },

  // Recuperación de contraseña
  resetPasswordToken: { type: String, default: null },
  resetPasswordExpires: { type: Date, default: null },

  // Seguridad
  failedLoginAttempts: { type: Number, default: 0 },
  lockUntil: { type: Date, default: null },

  //terminos 
  terms: { type: Boolean, default: false },
  privacy: { type: Boolean, default: false },
    
  // Tokens
  refreshTokens: [
    {
      token: String,
      createdAt: { type: Date, default: Date.now },
      userAgent: String,
      ip: String
    }
  ],

  // Roles
  roles: {
      type: [String],
      enum: ["user", "admin", "moderator"],
      default: ["user"],
    },


  // 2FA opcional
  twoFactorEnabled: { type: Boolean, default: false },
  twoFactorSecret: { type: String, default: null },

}, { timestamps: true });

export const User = model("User", UserSchema);

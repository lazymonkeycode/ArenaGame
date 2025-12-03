import { Document } from "mongoose";

export interface IUser extends Document {
 
  email: string;
  username: string;
  passwordHash: string;

  emailVerified: boolean;
  verificationToken?: string;
  verificationTokenExpires?: Date;

  resetPasswordToken?: string;
  resetPasswordExpires?: Date;

  roles: string[];
  twoFactorEnabled: boolean;
  twoFactorSecret?: string;
}

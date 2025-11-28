import jwt from "jsonwebtoken";

const ACCESS_SECRET = process.env.ACCESS_SECRET || "access-secret";
const REFRESH_SECRET = process.env.REFRESH_SECRET || "refresh-secret";



// auth.service.ts
export class AuthService {
  static async verifyToken(token: string) {
    const decoded = jwt.verify(token, process.env.JWT_SECRET_KEY!);
    const user = null
    if (!user) throw new Error("User not found");
    return user;
  }

  static async generateAccessToken(userId: string) {
  return jwt.sign({ userId }, ACCESS_SECRET, { expiresIn: "15m" });
    }
  static async  verifyAccessToken(token: string) {
  return jwt.verify(token, ACCESS_SECRET);
}
  static async  generateRefreshToken(userId: string) {
  return jwt.sign({ userId }, REFRESH_SECRET, { expiresIn: "7d" });
}
}



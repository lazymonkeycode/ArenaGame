import { Request, Response } from "express";
import { User } from "../models/User.model";
import { hashPassword, verifyPassword } from "../utils/password";
import { generateAccessToken, generateRefreshToken, verifyRefreshToken } from "../utils/jwt";

export async function register(req: Request, res: Response) {
  const { email, username, password } = req.body;

  const exists = await User.findOne({ email });
  if (exists) return res.status(400).json({ error: "Email already registered" });

  const hash = await hashPassword(password);

  const user = new User({
    email,
    username,
    passwordHash: hash,
    emailVerified: false
  });

  await user.save();

  return res.json({ message: "User registered" });
}

export async function login(req: Request, res: Response) {
  const { email, password } = req.body;

  const user = await User.findOne({ email });
  if (!user) return res.status(400).json({ error: "User not found" });

  const isValid = await verifyPassword(password, user.passwordHash);
  if (!isValid) {
    user.failedLoginAttempts++;
    await user.save();
    return res.status(400).json({ error: "Invalid password" });
  }

  const accessToken = generateAccessToken(user._id.toString());
  const refreshToken = generateRefreshToken(user._id.toString());

  user.refreshTokens.push({ token: refreshToken });
  await user.save();

  return res.json({ accessToken, refreshToken });
}

export async function refresh(req: Request, res: Response) {
  const { token } = req.body;

  try {
    const decoded: any = verifyRefreshToken(token);

    const user = await User.findById(decoded.userId);
    if (!user) return res.status(400).json({ error: "Invalid refresh token" });

    if (!user.refreshTokens.find((x) => x.token === token)) {
      return res.status(403).json({ error: "Refresh token revoked" });
    }

    const newAccess = generateAccessToken(user._id.toString());
    return res.json({ accessToken: newAccess });
  } catch (err) {
    return res.status(401).json({ error: "Invalid or expired refresh token" });
  }
}

export async function logout(req: Request, res: Response) {
  const { token } = req.body;

  const user = await User.findById((req as any).userId);
  if (!user) return res.status(400).json({ error: "User not found" });

  user.refreshTokens = user.refreshTokens.filter(t => t.token !== token);
  await user.save();

  return res.json({ message: "Logged out" });
}

import { Request, Response, NextFunction } from "express";
import {AuthService} from "../../domain/services/auth.service";

export async function authRequired(req: Request, res: Response, next: NextFunction) {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader) return res.status(401).json({ error: "No token provided" });

    const token = authHeader.split(" ")[1];
    if (!token) return res.status(401).json({ error: "Invalid token" });

   
    const decoded: any =await AuthService.verifyAccessToken(token);

    // Guardamos el ID del usuario en la request
    (req as any).userId = decoded.userId;

    next();
  } catch (err) {
    return res.status(401).json({ error: "Invalid or expired token" });
  }
}

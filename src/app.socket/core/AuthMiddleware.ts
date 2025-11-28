import jwt from "jsonwebtoken";
import {User} from "../../models/User.model";
import { AuthSocket, AuthTokenPayload } from "../../types/authSocket";
import type { ExtendedError } from "socket.io/dist/namespace";

export const authMiddleware = async (socket: AuthSocket, next: (err?: ExtendedError) => void) => {
  try {
    const token = socket.handshake.auth.token;
    if (!token) return next(new Error("No token provided"));

    const decoded = jwt.verify(token, process.env.JWT_SECRET_KEY!) as AuthTokenPayload
    socket.decoded = decoded;

    const user = await User.findById(decoded._id).select("_id email userename roles");
    if (!user) return next(new Error("User not found"));

    socket.user = user ;
    next();
  } catch (err) {
    next(new Error("Authentication error"));
  }
};

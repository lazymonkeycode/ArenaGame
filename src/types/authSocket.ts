import { Socket } from "socket.io";
import { User } from "../models/User.model";
import { IUser } from "../types/user.types";

export interface AuthSocket extends Socket {
  user: IUser;
  decoded?: AuthTokenPayload;
}


export interface AuthTokenPayload extends IUser {
  data:{userId: string}
  iat: number;
  exp: number;
}


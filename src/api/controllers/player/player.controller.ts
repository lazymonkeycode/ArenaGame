import { Response, Request } from "express";

import { User } from "../../../models/User.model";
import { AuthError } from "../../errors/error.handler";
import { ApiResponse } from "../../helpers/api.response";
import { Player } from "../../../models/Player.model";
class PlayerController {
  private handle: any;
  private user: any;

  constructor() {}

  getPlayer() {
    return async (req: Request, res: Response, next: any) => {
      try {
        const { userId } = req.params;

        //if(userId != bodyUserId) throw new AuthError("Invalid user")

        const player = await Player.findOne({ user: userId });

        if (!player) throw new AuthError("Player not found");

        ApiResponse.success(res, player, "", 200);
        return;
      } catch (error) {
        next(error);
      }
    };
  }

   createPlayer(){

    return async (req: Request, res: Response, next: any) =>{
    try {
      const { nickname } = req.body;
      const userId = (req as any).userId;

        const player = new Player({
            displayName:nickname,
            user: userId,
        })

        await player.save()

        ApiResponse.success(res, player, "", 200);
      
      return;
    } catch (error) {
      next(error);
    }
  }
  }

  async editPlayer(req: Request, res: Response, next: any) {
    try {
      const { userId: bodyUserId } = req.body;
      const userId = (req as any).userId;

      if (userId != bodyUserId) throw new AuthError("Invalid user");

      this.user = await User.findById(userId).select(
        "_id username email roles emailVerified terms privacy"
      );

      if (!this.user) throw new AuthError("Invalid user");

      ApiResponse.success(res, this.user, "", 200);
      return;
    } catch (error) {
      next(error);
    }
  }

  async deletePlayer(req: Request, res: Response, next: any) {
    try {
      const { userId: bodyUserId } = req.body;
      const userId = (req as any).userId;

      if (userId != bodyUserId) throw new AuthError("Invalid user");

      this.user = await User.findById(userId).select(
        "_id username email roles emailVerified terms privacy"
      );

      if (!this.user) throw new AuthError("Invalid user");

      ApiResponse.success(res, this.user, "", 200);
      return;
    } catch (error) {
      next(error);
    }
  }

  async getPlayerInfo(req: Request, res: Response, next: any) {
    try {
      const { userId: bodyUserId } = req.body;
      const userId = (req as any).userId;

      if (userId != bodyUserId) throw new AuthError("Invalid user");

      this.user = await User.findById(userId).select(
        "_id username email roles emailVerified terms privacy"
      );

      if (!this.user) throw new AuthError("Invalid user");

      ApiResponse.success(res, this.user, "", 200);
      return;
    } catch (error) {
      next(error);
    }
  }

  async getPlayerStats(req: Request, res: Response, next: any) {
    try {
      const { userId: bodyUserId } = req.body;
      const userId = (req as any).userId;

      if (userId != bodyUserId) throw new AuthError("Invalid user");

      this.user = await User.findById(userId).select(
        "_id username email roles emailVerified terms privacy"
      );

      if (!this.user) throw new AuthError("Invalid user");

      ApiResponse.success(res, this.user, "", 200);
      return;
    } catch (error) {
      next(error);
    }
  }

  async getUserFriends(req: Request, res: Response, next: any) {
    try {
      const { userId: bodyUserId } = req.body;
      const userId = (req as any).userId;

      if (userId != bodyUserId) throw new AuthError("Invalid user");

      this.user = await User.findById(userId).select(
        "_id username email roles emailVerified terms privacy"
      );

      if (!this.user) throw new AuthError("Invalid user");

      ApiResponse.success(res, this.user, "", 200);
      return;
    } catch (error) {
      next(error);
    }
  }

  async getUserStats(req: Request, res: Response, next: any) {
    try {
      const { userId: bodyUserId } = req.body;
      const userId = (req as any).userId;

      if (userId != bodyUserId) throw new AuthError("Invalid user");

      this.user = await User.findById(userId).select(
        "_id username email roles emailVerified terms privacy"
      );

      if (!this.user) throw new AuthError("Invalid user");

      ApiResponse.success(res, this.user, "", 200);
      return;
    } catch (error) {
      next(error);
    }
  }

  async getUserAction(action: string): Promise<any> {
    switch (action) {
      case "get":
        break;

      default:
        break;
    }
  }
}

export default new PlayerController();

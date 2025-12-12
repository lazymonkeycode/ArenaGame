import express from "express";

import { Server } from "colyseus";
import { WebSocketTransport } from "@colyseus/ws-transport";
import http from "http";
import { BattleRoom } from "./rooms/BattleRoom";

class GameServer {
  private gameServer: any;
  private app: any;
  private colyseusServer: any;
  private SERVER_PORT = process.env.GAME_SERVER_PORT ?? 3001;
  private SERVER_DOMINE = process.env.GAME_SEVER_DOMINE ?? "localhost";

  constructor() {
    this.app = express();
    this.gameServer = http.createServer(this.app);
    this.colyseusServer = null;
  }

  init() {
    const colyseusServer = new Server({
      transport: new WebSocketTransport({ server: this.gameServer }),
    });

    colyseusServer.define("battle", BattleRoom);
  }

  listen() {
    this.gameServer.listen(this.SERVER_PORT, () => {
      console.log(
        "🎮 Colyseus escuchando en " +
          this.SERVER_DOMINE +
          ":" +
          this.SERVER_PORT
      );
    });
  }
}

export default GameServer;

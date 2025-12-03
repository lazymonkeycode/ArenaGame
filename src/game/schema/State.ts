import { Schema, type, MapSchema } from "@colyseus/schema";
import { Player } from "./Player";

export class State extends Schema {
  @type({ map: Player }) players = new MapSchema<Player>();

    @type(["string"]) team1 = [];
  @type(["string"]) team2 = [];
  @type("string") queueType = "";

  createPlayer(id: string,userId:string,username:"pepe"="pepe") {
    this.players.set(id, new Player(userId,1,username));
  }

  removePlayer(id: string) {
    this.players.delete(id);
  }
}

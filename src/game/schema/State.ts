import { Schema, type, MapSchema ,ArraySchema} from "@colyseus/schema";
import { Player } from "./Player";

export class State extends Schema {
  @type({ map: Player }) players = new MapSchema<Player>();
 @type(["string"])
team1 = new ArraySchema<string>();

@type(["string"])
team2 = new ArraySchema<string>();
  @type("string") queueType = "";

  createPlayer(id: string,userId:string,username:"pepe"="pepe",team:number) {
    this.players.set(id, new Player(userId,team,username));
  }

  removePlayer(id: string) {
    this.players.delete(id);
  }
}



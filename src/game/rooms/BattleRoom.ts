import { Room, Client } from "colyseus";
import { State } from "../schema/State";
import { Player } from "../schema/Player";

export class BattleRoom extends Room<State> {
  fixedTimeStep = 1000 / 30; // 30 FPS servidor

  onCreate(options: any) {
    this.setState(new State());
   // console.log(options,"options")
    this.maxClients =6; 
    // Guardamos los equipos enviados por MatchQueue
    this.state.team1 = options.team1;
    this.state.team2 = options.team2;

  /*   console.log("🟦 Team 1:", this.state.team1);
    console.log("🟥 Team 2:", this.state.team2);
 */
    // recibir inputs del cliente
    this.onMessage("input", (client, input) => {
      const player = this.state.players.get(client.sessionId);
      if (!player) return;

      player.up = !!input.up;
      player.down = !!input.down;
      player.left = !!input.left;
      player.right = !!input.right;
    });

    // loop del servidor (física + movimiento)
    this.setSimulationInterval(() => this.update(), this.fixedTimeStep);
  }

  update() {
    this.state.players.forEach((player: Player) => {
      let dx = 0;
      let dy = 0;

      if (player.up) dy -= player.speed;
      if (player.down) dy += player.speed;
      if (player.left) dx -= player.speed;
      if (player.right) dx += player.speed;

      player.x += dx;
      player.y += dy;
    });
  }

   onUncaughtException (err: Error, methodName: string) {
        console.error("An error ocurred in", methodName, ":", err);
       // err.cause // original unhandled error
        err.message // original error message
    }
  onJoin(client: Client, options: any) {

    console.log("Jugador conectado:", client.sessionId);
  
    const userId = options.userId;
    const username = options.username || "pepe";
    const queueType = options.queueType;

    const team = this.state.team1.includes(userId) ? 1 : 2;

    this.state.createPlayer(client.sessionId, userId, username,team);
  
    const newPlayer = {
    userId: options.userId,
    username: options.username,
    team, // 1 o 2
    ready: false,
  };

  console.log(this.state.players,"this.state.players")

  this.broadcast("match:player-join", newPlayer);
  
    //enviar mensagee a los clientes
     this.state.players.forEach((player:any) => {
      if(player.team == team){

        //this.clients.getById(player.id).send("match:player-join", newPlayer)
        //.send("teamMessage", { text: username+" se ha unido a la sala!" });
      }
    }); 
  }

  onLeave(client: Client) {
    this.state.removePlayer(client.sessionId);
    console.log("Jugador desconectado:", client.sessionId);
  }
}

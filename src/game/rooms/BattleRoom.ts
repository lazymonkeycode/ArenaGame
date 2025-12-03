import { Room, Client } from "colyseus";
import { State } from "../schema/State";
import { Player } from "../schema/Player";

export class BattleRoom extends Room<State> {
  fixedTimeStep = 1000 / 30; // 30 FPS servidor

  onCreate(options: any) {
    this.setState(new State());

   
    this.maxClients = 3; 
    // Guardamos los equipos enviados por MatchQueue
    this.state.team1 = options.team1;
    this.state.team2 = options.team2;

    console.log("🟦 Team 1:", this.state.team1);
    console.log("🟥 Team 2:", this.state.team2);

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

  onJoin(client: Client, options: any) {
/*     const userId = options.userId;
    const queueType = options.queueType;
 */

    console.log("unidoooooooooooooo clienteeeeeeeeeeee",this.state.team1,this.state.team2)
    //crear jugadorrrrrrrr!!!!

/*     this.state.createPlayer(client.sessionId, userId, queueType);
    console.log("Jugador conectado:", client.sessionId);
 */
    //enviar mensagee a los clientes
    /* this.state.team1.forEach((userId) => {
      const target = [...this.clients].find(
        (c) => c.userData.userId === userId
      );
      target?.send("teamMessage", { text: "Vamos Team 1!" });
    }); */
  }

  onLeave(client: Client) {
    this.state.removePlayer(client.sessionId);
    console.log("Jugador desconectado:", client.sessionId);
  }
}

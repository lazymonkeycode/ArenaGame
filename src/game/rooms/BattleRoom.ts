import { Room, Client } from "colyseus";
import { State } from "../schema/State";
import { Player } from "../schema/Player";

export class BattleRoom extends Room<State> {
  fixedTimeStep = 1000 / 30; // 30 FPS servidor

  onCreate() {
    this.setState(new State());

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

  onJoin(client: Client) {
    this.state.createPlayer(client.sessionId);
    console.log("Jugador conectado:", client.sessionId);
  }

  onLeave(client: Client) {
    this.state.removePlayer(client.sessionId);
    console.log("Jugador desconectado:", client.sessionId);
  }
}

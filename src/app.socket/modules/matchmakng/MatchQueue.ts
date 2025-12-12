import type { AuthSocket } from "../../../types/authSocket";
import { matchMaker } from "colyseus";
import { on } from "events";
import type { Server } from "socket.io";

interface QueuePlayer {
  socket: AuthSocket;
  userId: string;
}

type CallbackOnMatchFound = (
  roomId: string,
  endpoint: string,
  sessionId: string
) => void;

export class MatchQueue {
  private queueTeam1: QueuePlayer[] = [];
  private queueTeam2: QueuePlayer[] = [];

  private queueType: string;
  private maxTeamLength: number;
  public onMatchFound: CallbackOnMatchFound | null;

  constructor(queueType: string) {
    this.queueType = queueType;
    this.maxTeamLength = queueType == "1v1" ? 1 : queueType == "2v2" ? 2 : 3;
    this.onMatchFound = null;
  }

  addPlayer(player: QueuePlayer) {
    console.log(
      this.queueTeam1.length,
      this.queueTeam2.length,
      this.maxTeamLength
    );
    console.log("q1", this.queueTeam1.length, "q2", this.queueTeam2.length);
    const queue =
      this.queueTeam1.length < this.maxTeamLength
        ? this.queueTeam1
        : this.queueTeam2;

    if (this.queueTeam1.find((p) => p.userId === player.userId)) return;
    if (this.queueTeam2.find((p) => p.userId === player.userId)) return;

    queue.push(player);

    const myTeam =
      this.queueTeam1.length < this.maxTeamLength ? "team1" : "team2";

    console.log("team1 ", this.queueTeam1, "team2 ", this.queueTeam2);

    this.tryMatch(myTeam);
  }

  removePlayer(userId: string) {
    [this.queueTeam1, this.queueTeam2].forEach((queue) => {
      const index = queue.findIndex((p) => p.userId === userId);
      if (index >= 0) queue.splice(index, 1);
    });
  }

  emptyQueues() {
    this.queueTeam1 = [];
    this.queueTeam2 = [];
  }

  removeFromQueue(userId: string) {
    [this.queueTeam1, this.queueTeam2].forEach((queue) => {
      const index = queue.findIndex((p) => p.userId === userId);
      if (index >= 0) queue.splice(index, 1);
    });

    console.log("q1", this.queueTeam1.length, "q2", this.queueTeam2.length);
  }

  private async tryMatch(team: string) {
    // Si hay jugadores en ambos equipos
    if (
      this.queueTeam1.length == this.maxTeamLength &&
      this.queueTeam2.length == this.maxTeamLength
    ) {
      /* const p1 = this.queueTeam1.shift()!;
      const p2 = this.queueTeam2.shift()!; */

      const playerTeam1Ids = this.queueTeam1.map((p: any) => p.userId);
      const playerTeam2Ids = this.queueTeam2.map((p: any) => p.userId);

      const playersIds = [...playerTeam1Ids, ...playerTeam2Ids];

      const myTeam = team == "team1" ? playerTeam1Ids : playerTeam2Ids;

      try {
        const reservation = await matchMaker.create("battle", {
          players: playersIds,
          team1: playerTeam1Ids,
          team2: playerTeam2Ids,
          maxClients: this.maxTeamLength * 2,
          queueType: this.queueType,
        });

        const roomId = reservation.room.roomId;
        const endpoint = reservation.room.processId;
        const sessionId = reservation.sessionId;

        console.log("🔥 Room creada:", reservation);

        this.emitMatchFound(reservation, myTeam);

        if (this.onMatchFound) this.onMatchFound(roomId, endpoint, sessionId);

        this.emptyQueues();
      } catch (error) {
        console.error("❌ Error creating room:", error);
      }
    }
  }

  emitMatchFound(room: any, team: any) {
    [...this.queueTeam1, ...this.queueTeam2].forEach((p) => {
      p.socket.emit("match:found", room);
    });
  }
}

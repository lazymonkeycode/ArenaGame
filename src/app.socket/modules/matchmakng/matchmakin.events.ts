import type { Server as IOServer, Socket } from "socket.io";
import type { AuthSocket } from "../../../types/authSocket";
import type { ConnectionManager } from "../../core/ConnectionManager";

interface QueuePlayer {
  socket: AuthSocket;
  userId: string;
}

const queue: QueuePlayer[] = [];

export default function registerMatchEvents({io,socket,connections,gameServer}:
 { io: IOServer,
  socket: AuthSocket,
  connections: ConnectionManager,
  gameServer: any} // <-- referencia al servidor de Colyseus
) {

  // 🚀 Player inicia matchmaking
  socket.on("match:find", () => {
    const userId = socket.user._id.toString();

    // Evitar duplicados
    if (queue.find((p) => p.userId === userId)) return;

    queue.push({ socket, userId });
    console.log("Queue:", queue.map((p) => p.userId));

    // Intentar emparejar
    tryMatch(io, gameServer);
  });

  // ❌ Player cancela matchmaking
  socket.on("match:cancel", () => {
    removeFromQueue(socket.user._id.toString());
  });

  // Desconexión => sacar de la cola
  socket.on("disconnect", () => {
    removeFromQueue(socket.user._id.toString());
  });
}

// 🟩 Remover player de la cola
function removeFromQueue(userId: string) {
  const index = queue.findIndex((p) => p.userId === userId);
  if (index >= 0) queue.splice(index, 1);
}



// 🧠 Intentar emparejar 2 jugadores
async function tryMatch(io: IOServer, gameServer: any) {
  if (queue.length < 2) return;

  console.log("🎯 Matching players...");

  const p1 = queue.shift()!;
  const p2 = queue.shift()!;

  try {
    // 🎮 Crear sala de Colyseus
    const room = await gameServer.createRoom("battle", {
      players: [p1.userId, p2.userId]
    });

    console.log("🔥 Room creada:", room.roomId);

    // Notificar a los jugadores
    p1.socket.emit("match:found", {
      roomId: room.roomId,
      endpoint: room.publicAddress,
    });

    p2.socket.emit("match:found", {
      roomId: room.roomId,
      endpoint: room.publicAddress,
    });

  } catch (err) {
    console.error("Error creating room:", err);
  }
}

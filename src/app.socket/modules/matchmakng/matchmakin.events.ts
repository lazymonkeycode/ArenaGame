import type { Server as IOServer, Socket } from "socket.io";
import type { AuthSocket } from "../../../types/authSocket";
import type { ConnectionManager } from "../../core/ConnectionManager";
import { matchMaker } from "colyseus";
import { MatchQueue } from "./MatchQueue";
interface QueuePlayer {
  socket: AuthSocket;
  userId: string;
}

  const matchQueue1v1 = new MatchQueue("1v1");
  
  const matchQueue2v2 = new MatchQueue("2v2");
 
  const matchQueue3v3 = new MatchQueue("3v3");



export default function registerMatchmakingEvents({io,socket,connections}:
 { io: IOServer,
  socket: AuthSocket,
  connections: ConnectionManager,
} // <-- referencia al servidor de Colyseus
) {



  //console.log(gameServer,"gameServer")
  // 🚀 Player inicia matchmaking
  socket.on("match:find", (data) => {
    const userId = socket.user._id.toString();
    const queueType = data.mode;
    // Evitar duplicados
    console.log(queueType,"queueType")
    if(queueType == "1v1") matchQueue1v1.addPlayer({ socket, userId});

    if(queueType == "2v2") matchQueue2v2.addPlayer({ socket,  userId});
    if(queueType == "3v3") matchQueue3v3.addPlayer({ socket,  userId});
    
  });

  // ❌ Player cancela matchmaking
  socket.on("match:cancel", () => {
    console.log("match:cancel");
    matchQueue1v1.removeFromQueue(socket.user._id.toString());
     matchQueue2v2.removeFromQueue(socket.user._id.toString());
     matchQueue3v3.removeFromQueue(socket.user._id.toString());
  });

  // Desconexión => sacar de la cola
  socket.on("disconnect", () => {
     matchQueue1v1.removeFromQueue(socket.user._id.toString());
     matchQueue2v2.removeFromQueue(socket.user._id.toString());
     matchQueue3v3.removeFromQueue(socket.user._id.toString());
  });
}






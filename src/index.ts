import mongoose from "mongoose";
import dotenv from "dotenv";
//servers
import SocketServer from "./app.socket/sockServer";
import ApiServer from "./api/apiServer";
import GameServer from "./game/gameServer";

//dotenv
dotenv.config();

//api
const apiServer = new ApiServer();
apiServer.init();

//server sock app
const sockServer = new SocketServer(apiServer.getApiServer());
sockServer.init();

//game server
const gameServer = new GameServer();
gameServer.init();

sockServer.listen();
gameServer.listen();


mongoose
  .connect(process.env.MONGODB_URI ?? "mongodb://localhost:27017/arenagame")
  .then(() => {
    console.log("Conexión a MongoDB establecida con éxito");

    // Iniciar el servidor
    /* server.listen(PORT, () => {
      console.log(`Servidor corriendo en puerto ${PORT}`)
      console.log(`Socket.IO escuchando.`)
      console.log(`Frontend disponible en http://localhost:${PORT}`)
    }) */
  })
  .catch((err) => {
    console.error("Error al conectar a MongoDB:", err);
    process.exit(1);
  });

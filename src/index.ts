import express from "express";
import { Server } from "colyseus";
import { WebSocketTransport } from "@colyseus/ws-transport";
import  {Server as Sock} from 'socket.io'
import http from "http";
import cors from "cors";
import morgan from "morgan";
import mongoose from 'mongoose'
/* import initializeSocket from './socketHandler.js' */
import dotenv from 'dotenv'


import { SocketServer } from "./app.socket/core/SocketServer";

//import ngrok from '@ngrok/ngrok'

// Cargar variables de entorno
dotenv.config();
 
import { BattleRoom } from "./game/rooms/BattleRoom";

// Crear app Express
const app = express();
app.use(cors());
app.use(morgan("dev"));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
  
// Servidor HTTP
const server = http.createServer(app);

// Crear servidor Colyseus
const gameServer = new Server({
  transport: new WebSocketTransport({ server })
});

// Registrar tu sala
//gameServer.define("battle", BattleRoom);

// Endpoint simple para probar
app.get("/", (req, res) => {
  res.send("Colyseus TypeScript server running ✔");
});

// Arrancar servidor
const PORT = process.env.SERVER_PORT || 3000;

server.listen(PORT, () => {
  console.log(`🚀 Servidor Colyseus escuchando en ws://localhost:${PORT}`);
});



const appSocket = new SocketServer(new Sock(server, {
  transports:["websocket"],
  
  cors: {
    origin: function (origin, callback) {
      const allowedOrigins = [process.env.CLIENT_URL || "http://localhost:3000","http://localhost:3001", "http://localhost:3005", "http://localhost:3006"]
      
      if (!origin || allowedOrigins.includes(origin)) {
        callback(null, true);
      } else {
        callback(new Error("No permitido por CORS"));
      }
    }, 
    methods: ["GET", "POST"]
  } 
}) ) 


appSocket.init()

mongoose.connect(process.env.MONGODB_URI ?? "mongodb://localhost:27017/arenagame")
  .then(() => {
    console.log('Conexión a MongoDB establecida con éxito')
    
    // Iniciar el servidor
    /* server.listen(PORT, () => {
      console.log(`Servidor corriendo en puerto ${PORT}`)
      console.log(`Socket.IO escuchando.`)
      console.log(`Frontend disponible en http://localhost:${PORT}`)
    }) */
  })
  .catch(err => {
    console.error('Error al conectar a MongoDB:', err)
    process.exit(1)
  })

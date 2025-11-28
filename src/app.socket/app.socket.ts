/*  */
/* import PostSocketEvents from "./postEvents.js"; */
/* import UserSocketEvents from "./userEvents.js"; */
/* import User from "../models/User.model"
import jwt from 'jsonwebtoken'
import type { Socket } from "socket.io";
import CallSocketEvents from "./callEvents.js";

import MessagesSocketEvents from "./messagesEvents.js"; */

type IUser = typeof User & {
    _id: string | undefined;
    username: string;
    email: string;
    // otros campos relevantes del usuario
};
// 🔹 1️⃣ Extiende el tipo base de Socket
export interface AuthSocket extends Socket {
    user: IUser; // tu modelo o un tipo de usuario
    decoded?: any; // el payload del JWT
}

export interface PayloadUser extends jwt.JwtPayload {
    _id: string | undefined;
    username: string;
    email: string;
    // otros campos relevantes del usuario
}

interface SocketEventInterface {
    io: any,
    connectedClients: Map<string, any>,
    middleware(socket: any, next: any): Promise<void>,
    init(): void,
    connect(socket: any): void,
    disconnect(socket: any, reason: string): Promise<void>,
    getConnectedClients(): Map<string, any>,
    cast(to: any, event: string, data?: any): void

}


export class SocketEvent implements SocketEventInterface {

    io: any
    connectedClients: Map<string, any>

    constructor(io: any) {
        this.io = io
        this.connectedClients = new Map()

    }

    async middleware(socket: AuthSocket, next: any): Promise<void> {

        const token = socket.handshake.auth.token;

        // console.log(socket)
        //console.log("token",token)
        console.log(token, "socket decoded")

        if (!token) {
            next(new Error('Authentication error: Token not provided'));

        }

        try {

            const decoded = jwt.verify(token, process.env.JWT_SECRET_KEY!) as PayloadUser;

            console.log(decoded)
            socket.decoded = decoded;

            const user = await User.findById(decoded._id)

            if (!user) return next(new Error('Authentication error user not found'));

            socket.user = user

            return next()


        } catch (error: any) {
            console.error('Socket authentication error:', error.message);
            return next(new Error('Authentication error ' + error.message));
        }



    }


    init() {

        this.io.use(this.middleware.bind(this))

        this.io.on("connection", this.connect.bind(this))


    }

    async connect(socket: AuthSocket) {

        console.log("a user connected");
        //  console.log(socket)
        // await this.handleConnection(socket);
        socket.emit("user-connected", {
            message: "a new user has connected " + socket.id
        })

        if(!socket.user || !socket.user._id) return;


        const userId = socket.user._id.toString()
        this.connectedClients.set(userId, socket)

            const callEvents = new CallSocketEvents(this.io, socket, this.connectedClients)
            callEvents.subscribeEvents(socket)

        const postEvents = new PostSocketEvents(this.io, socket, this.connectedClients)
        postEvents.subscribeEvents(socket)

         const messageEvents = new MessagesSocketEvents(this.io, socket, this.connectedClients)
        messageEvents.subscribeEvents(socket)

        const userEvents = new UserSocketEvents(this.io, socket, this.connectedClients)
        userEvents.subscribeEvents(socket)

        await userEvents.onUserConnected(socket)



       // socket.on("disconnect", (reason) => this.disconnect(socket, reason));

    }

    async disconnect(socket: AuthSocket, reason: string) {
        try {
            const user = socket.user;
            if (!user || !user._id) return; // 👈 chequeo explícito


            const friends = await User.findById(user._id);
            if (this.connectedClients.has(user?._id.toString())) {
                this.cast(friends, "friend-disconnect", null);
                this.connectedClients.delete(user?._id.toString());
            }

            console.log(`User ${user._id} disconnected: ${reason}`);
        } catch (error) {
            console.error(error);
        }
    }



    getConnectedClients(): Map<string, any> {
        return this.connectedClients
    }




    cast(to: IUser[], event: string, data: any | null): void {
        if (to) {
            to.forEach(async (sock) => {

                if (!sock._id) return;

                const socket = this.connectedClients.get(sock._id)

                if (socket) {
                    socket.emit(event, {
                        _id: sock._id,
                        ...data
                    })
                }

            });
        }

    }


}

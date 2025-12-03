import { Schema, type } from "@colyseus/schema";

export class Player extends Schema {
  @type("string") userId: string = "";   // ID real del jugador (Mongo u otro)
  @type("string") username: string = ""; // opcional
      // 1 o 2

  @type("string") character: string = ""; // personaje elegido
  @type("boolean") ready: boolean = false;

  // posición en el mapa
  @type("number") x: number = 250;
  @type("number") y: number = 250;

  @type("number") speed: number = 4;

  // inputs enviados por el cliente
  @type("boolean") up: boolean = false;
  @type("boolean") down: boolean = false;
  @type("boolean") left: boolean = false;
  @type("boolean") right: boolean = false;

  constructor(userId: string, team: number, username: string = "") {
    super();
    this.userId = userId;

    this.username = username;
  }
}

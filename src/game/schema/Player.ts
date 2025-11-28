import { Schema, type, } from "@colyseus/schema";

export class Player extends Schema {
  @type("number") x: number = 250;
  @type("number") y: number = 250;
  @type("number") speed: number = 4;

  // inputs actuales enviados por el cliente
  @type("boolean") up: boolean = false;
  @type("boolean") down: boolean = false;
  @type("boolean") left: boolean = false;
  @type("boolean") right: boolean = false;
}

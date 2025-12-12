import express from "express";
import cors from "cors";
import morgan from "morgan";
import path from "path";
import cookieParser from "cookie-parser";
import { errorHandler } from "./middlewares/errors.middleware";
import apiRouter from "./routes/routes";
import { Request, Response } from "express";


class ApiServer {
  private apiServer: any;
  private staticPath: string;
  private FRONTEND_URL :string;
  

  constructor() {
    this.apiServer = express();
    this.staticPath = path.join(__dirname, "../public");
    this.FRONTEND_URL = path.join(this.staticPath,"frontend") 
  }

  init() {
    //app required middlewares
    this.setMiddlewares();
  }

  getApiServer() {
    return this.apiServer;
  }

  setRoutes() {
    //routes
    this.apiServer.use("/api", apiRouter);
  }

  setMiddlewares() {
    
    
    this.apiServer.use(cors());
    this.apiServer.use(morgan("dev"));
    this.apiServer.use(cookieParser());
    this.apiServer.use(express.urlencoded({ extended: true }));
    this.apiServer.use(express.json());

    //routes
    this.setRoutes();

    //frontend
    this.serveFrontend()

    //errors
    this.apiServer.use(errorHandler);
  }

  private serveFrontend() {

    this.apiServer.use(express.static(this.staticPath));

   this.apiServer.use( (req:Request, res:Response, next:any) => {
    // Excluimos las rutas de API que ya están manejadas
    if (!req.url.startsWith('/api/')) res.sendFile(path.join(this.FRONTEND_URL, 'index.html'))
  })  
  }

}

export default ApiServer;

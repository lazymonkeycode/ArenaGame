import { Router } from "express";
import authRoutes from "./auth.routes";
import userRoutes from "./user.routes";
import playerRoutes from './player.routes'
/* import clienteRoutes from "./clienteRoutes";
import prestamoRoutes from "./prestamoRoutes";
import pagoRoutes from "./pagoRoutes";
import activityRoutes from "./activityRoutes";
import notificationRoutes from "./notificationRoutes";
import roomRoutes from "./roomRoutes"; */

const apiRouter = Router();

// Aquí montamos todos los routers secundarios
apiRouter.use("/auth", authRoutes);
apiRouter.use("/users", userRoutes);
apiRouter.use("/players", playerRoutes);

/* apiRouter.use("/clientes", clienteRoutes);
apiRouter.use("/prestamos", prestamoRoutes);
apiRouter.use("/pagos", pagoRoutes);
apiRouter.use("/activities", activityRoutes);
apiRouter.use("/notifications", notificationRoutes);
apiRouter.use("/rooms", roomRoutes); */

export default apiRouter;

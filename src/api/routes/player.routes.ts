import { Router } from "express";
//import authController from "../controllers/auth/auth.contorller";
import { authRequired,noAuthRoute } from "../middlewares/auth.middleware";
import { loginValidationRules,registerValidationRules } from "../services/validation/auth.validator";
import { validateRequest } from "../middlewares/validator.middleware";
import authContorller from "../controllers/auth/auth.contorller";
import userController from "../controllers/users/users.controller";
import { requireAnyRole } from "../middlewares/role.middleware";
import playerController from "../controllers/player/player.controller";
import { createPlayerValidationRules } from "../services/validation/player.validator";

const router = Router();
 


router.get("/player/:userId", authRequired, requireAnyRole(["admin", "user","moderator"]),playerController.getPlayer());


router.post("/create", authRequired,createPlayerValidationRules,validateRequest,
     requireAnyRole(["admin", "user","moderator"]),playerController.createPlayer());


/* 





//router.get("/verify/:token",authRequired, verify);
*/
export default router;
import { Router } from "express";
//import authController from "../controllers/auth/auth.contorller";
import { authRequired,noAuthRoute } from "../middlewares/auth.middleware";
import { loginValidationRules,registerValidationRules } from "../services/validation/auth.validator";
import { validateRequest } from "../middlewares/validator.middleware";
import authContorller from "../controllers/auth/auth.contorller";
import userController from "../controllers/users/users.controller";
import { requireAnyRole } from "../middlewares/role.middleware";

const router = Router();
 


router.get("/user", authRequired, requireAnyRole(["admin", "user","moderator"]),userController.getUser());


/* 





//router.get("/verify/:token",authRequired, verify);
*/
export default router;
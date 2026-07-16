import express from "express";
import { validate } from "../../middlewares/validate.js";
import { loginSchema, registerSchema } from "../../validators/auth/auth.validator.js";
import { authController } from "../../controllers/auth/authController.js";
import { authGaurd } from "../../middlewares/auth.middleware.js";

const router = express.Router();

router.post("/register", validate(registerSchema), authController.register);
router.post("/login", validate(loginSchema), authController.login);
router.get("/me", authGaurd, authController.getCurrentUser);
export default router;
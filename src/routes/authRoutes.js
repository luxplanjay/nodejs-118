import { Router } from "express";
import { celebrate } from "celebrate";
import {
  loginUser,
  logOutUser,
  refreshUserSession,
  registerUser,
  requestResetEmail,
  resetPassword,
} from "../controllers/authController.js";
import {
  loginUserSchema,
  registerUserSchema,
  requestResetEmailSchema,
  resetPwdSchema,
} from "../validations/authValidation.js";

const router = Router();

router.post("/auth/register", celebrate(registerUserSchema), registerUser);
router.post("/auth/login", celebrate(loginUserSchema), loginUser);
router.post("/auth/logout", logOutUser);
router.post("/auth/refresh", refreshUserSession);
router.post(
  "/auth/request-reset-email",
  celebrate(requestResetEmailSchema),
  requestResetEmail
);

router.post("/auth/reset-password", celebrate(resetPwdSchema), resetPassword);

export default router;

// cat-store.com

// contact@cat-store.com

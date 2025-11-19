import { Router } from "express";
import { celebrate } from "celebrate";
import {
  loginUser,
  logOutUser,
  registerUser,
} from "../controllers/authController.js";
import {
  loginUserSchema,
  registerUserSchema,
} from "../validations/authValidation.js";

const router = Router();

router.post("/auth/register", celebrate(registerUserSchema), registerUser);
router.post("/auth/login", celebrate(loginUserSchema), loginUser);
router.post("/auth/logout", logOutUser);

export default router;

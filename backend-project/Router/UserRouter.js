import express from "express";
import { Login, Register, verifyUser } from "../Controller/UserController.js";
import { verify } from "../middleware/authUser.js";

export const userRouter = express.Router();

userRouter.post("/register",Register)
userRouter.post("/login",Login)
userRouter.get("/verify", verify,verifyUser);
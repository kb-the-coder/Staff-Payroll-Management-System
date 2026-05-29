import express from "express";
import { Add, Get } from "../Controller/StaffController.js";



export const staffRouter = express.Router();

staffRouter.post("/create",Add)
staffRouter.get("/get",Get)
staffRouter.get("/get/:id", Get);
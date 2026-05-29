import express from "express";
import { Add, Get } from "../Controller/DepartmentController.js";


export const departmentRouter = express.Router();

departmentRouter.post("/create",Add)
departmentRouter.get("/get",Get)
departmentRouter.get("/get/:id", Get);



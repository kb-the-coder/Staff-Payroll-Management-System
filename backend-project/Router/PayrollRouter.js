import express from "express";
import { Add, Edit, Get, Remove } from "../Controller/PayrollController.js";

export const payrollRouter = express.Router();

payrollRouter.post("/create", Add);
payrollRouter.get("/get", Get);
payrollRouter.put("/update/:id", Edit);
payrollRouter.delete("/delete/:id", Remove);
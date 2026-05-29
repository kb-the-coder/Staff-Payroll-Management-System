import express from "express";
import cors from "cors";
import "dotenv/config";
import { db_conn } from "./config/db.js";
import { userRouter } from "./Router/UserRouter.js";
import { departmentRouter } from "./Router/DepartmentRouter.js";
import { staffRouter } from "./Router/StaffRouter.js";
import { payrollRouter } from "./Router/PayrollRouter.js";

const app = express();
const port = process.env.PORT;
db_conn();

app.use(express.json());
app.use(
  cors({
    origin: [
      "http://localhost:5173",
      "http://localhost:5174",
      "http://localhost:5175",
    ],
    credentials: true,
  }),
);

app.listen(port, () => {
  console.log(`Server Running Well on http://localhost:${port}`);
});

app.get("/", (req, res) => {
  res.send("Api Route Running Well");
});

app.use("/api/auth", userRouter);

app.use("/api/department", departmentRouter);
app.use("/api/staff", staffRouter);
app.use("/api/payroll", payrollRouter);

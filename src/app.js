import express from 'express';
import cors from 'cors';
import authRouter from './routes/auth.routes.js'
import companyRouter from './routes/company.routes.js';
import applicationRouter from './routes/application.routes.js';
import { dashboardRouter } from './routes/dashboard.routes.js';
import { mockInterviewRouter } from './routes/mockInterview.routes.js';
import { getProfileRouter } from './routes/user.routes.js';
import resumeRoutes from "./routes/resume.routes.js";

const app = express();
app.use(cors({
  origin: "http://localhost:5173",
  methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
  allowedHeaders: ["Content-Type", "Authorization"]
}));

app.use(express.json());
app.use("/auth", authRouter );
app.use("/companies", companyRouter);
app.use("/applications", applicationRouter);
app.use("/dashboard", dashboardRouter);
app.use("/mock-interviews", mockInterviewRouter);
app.use("/profile", getProfileRouter);
app.use("/api/resume", resumeRoutes);
export default app;

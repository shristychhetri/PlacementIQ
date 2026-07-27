import express from 'express';
import authRouter from './routes/auth.routes.js'
import companyRouter from './routes/company.routes.js';
import applicationRouter from './routes/application.routes.js';
import { dashboardRouter } from './routes/dashboard.routes.js';
import { mockInterviewRouter } from './routes/mockInterview.routes.js';
const app = express();

app.use(express.json());
app.use("/auth", authRouter );
app.use("/companies", companyRouter);
app.use("/applications", applicationRouter);
app.use("/dashboard", dashboardRouter);
app.use("/mock-interviews", mockInterviewRouter);
export default app;

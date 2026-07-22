import express from 'express';
import authRouter from './routes/auth.routes.js'
import companyRouter from './routes/company.routes.js';
const app = express();

app.use(express.json());
app.use("/auth", authRouter );
app.use("/companies", companyRouter);

export default app;

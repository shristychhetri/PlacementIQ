import express from "express"
import { authenticateUser } from "../middleware/auth.middleware.js";
import { isCoordinator, isStudent } from "../middleware/role.middleware.js";
import { studentDashboard, coordinatorDashboard } from "../controllers/dashboard.controller.js";
export const dashboardRouter = express.Router();

dashboardRouter.get("/", authenticateUser, isStudent, studentDashboard);
dashboardRouter.get("/coordinator", authenticateUser, isCoordinator, coordinatorDashboard);


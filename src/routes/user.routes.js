import express from "express"
import { authenticateUser } from "../middleware/auth.middleware.js";
import { isCoordinator, isStudent } from "../middleware/role.middleware.js";
import { getStudentProfile } from "../controllers/user.controller.js";

export const getProfileRouter = express.Router();

getProfileRouter.get("/", authenticateUser, isStudent, getStudentProfile);

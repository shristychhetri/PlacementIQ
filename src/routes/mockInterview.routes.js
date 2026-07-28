import express from "express";
import { getAllMockInterviews, getMyMockInterviews, scheduleMockInterview } from "../controllers/mockInterview.controller.js";
import { authenticateUser } from "../middleware/auth.middleware.js";
import { isCoordinator, isStudent } from "../middleware/role.middleware.js";


export const mockInterviewRouter = express.Router();

mockInterviewRouter.post("/", authenticateUser, isCoordinator, scheduleMockInterview);
mockInterviewRouter.get("/", authenticateUser, isCoordinator, getAllMockInterviews);
mockInterviewRouter.get("/me", authenticateUser, isStudent, getMyMockInterviews);

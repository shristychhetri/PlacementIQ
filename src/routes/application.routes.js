import express from "express"
import { authenticateUser } from "../middleware/auth.middleware.js";
import { isCoordinator, isStudent } from "../middleware/role.middleware.js";
import { registerInterest, getAppliedCompany, deleteApplicationById, getApplicantsByCompany, updateApplicationStatus } from "../controllers/application.controller.js";


const applicationRouter = express.Router();

applicationRouter.post("/", authenticateUser, isStudent, registerInterest);
applicationRouter.get("/",authenticateUser, isStudent, getAppliedCompany);
applicationRouter.delete("/:id", authenticateUser, isStudent, deleteApplicationById);
applicationRouter.get("/company/:companyId", authenticateUser, isCoordinator, getApplicantsByCompany);
applicationRouter.put("/:id/status", authenticateUser, isCoordinator, updateApplicationStatus );


export default applicationRouter;
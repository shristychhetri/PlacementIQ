import express from "express";
import { createCompany, getCompanies, getCompanyById } from "../controllers/company.controller.js";
import { authenticateUser } from "../middleware/auth.middleware.js";
import { isCoordinator } from "../middleware/role.middleware.js";


const companyRouter = express.Router();

companyRouter.post("/",authenticateUser,isCoordinator, createCompany)
companyRouter.get("/", authenticateUser, getCompanies)
companyRouter.get("/:id", authenticateUser, getCompanyById)

export default companyRouter;
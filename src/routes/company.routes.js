import express from "express";
import { createCompany, getCompanies, getCompanyById, updateCompany } from "../controllers/company.controller.js";
import { authenticateUser } from "../middleware/auth.middleware.js";
import { isCoordinator } from "../middleware/role.middleware.js";


const companyRouter = express.Router();

companyRouter.post("/",authenticateUser,isCoordinator, createCompany)
companyRouter.get("/", authenticateUser, getCompanies)
companyRouter.get("/:id", authenticateUser, getCompanyById)
companyRouter.put("/:id", authenticateUser, isCoordinator, updateCompany)

export default companyRouter;
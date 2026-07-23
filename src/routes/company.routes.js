import express from "express";
import { createCompany, deleteCompany, getCompanies, getCompanyById, updateCompany } from "../controllers/company.controller.js";
import { authenticateUser } from "../middleware/auth.middleware.js";
import { isCoordinator } from "../middleware/role.middleware.js";


const companyRouter = express.Router();

companyRouter.post("/",authenticateUser,isCoordinator, createCompany)
companyRouter.get("/", authenticateUser, getCompanies)
companyRouter.get("/:id", authenticateUser, getCompanyById)
companyRouter.put("/:id", authenticateUser, isCoordinator, updateCompany)
companyRouter.delete("/:id", authenticateUser, isCoordinator, deleteCompany)

export default companyRouter;
import express from 'express';
import homeController from '../controllers/index.controllers.js';
import auth from '../middleware/auth.middleware.js';


const router = express.Router();
router.get("/profile", auth ,homeController);

export default router;
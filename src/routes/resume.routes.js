
import express from "express";
import multer from "multer";

import { authenticateUser } from "../middleware/auth.middleware.js";
import { isStudent } from "../middleware/role.middleware.js";
import resumeUpload from "../middleware/resumeUpload.middleware.js";

import { extractResumeText } from "../services/resumeParser.service.js";
import { analyzeResume } from "../services/gemini.service.js";

import {
  saveResumeAnalysis,
  getResumeAnalysisHistory,
  getResumeAnalysisById
} from "../services/resumeAnalysis.service.js";

const router = express.Router();

// Handle Multer upload errors
const uploadResume = resumeUpload.single("resume");

const handleResumeUpload = (req, res, next) => {
  uploadResume(req, res, (error) => {
    if (!error) {
      return next();
    }


    if (error instanceof multer.MulterError) {
      if (error.code === "LIMIT_FILE_SIZE") {
        return res.status(413).json({
          message: "Resume file size must not exceed 5 MB."
        });
      }

      if (
  error.code === "LIMIT_UNEXPECTED_FILE" ||
  error.code === "LIMIT_FILE_COUNT"
)  {
        return res.status(400).json({
          message: "Only one resume can be uploaded at a time."
        });
      }

      return res.status(400).json({
        message: "File upload failed. Please check your uploaded file."
      });
    }

    return res.status(400).json({
      message: error.message || "Invalid file upload."
    });
  });
};

// GET: Fetch student's resume analysis history
router.get(
  "/history",
  authenticateUser,
  isStudent,
  async (req, res) => {
    try {
      const history = await getResumeAnalysisHistory(req.user.id);

      return res.status(200).json({
        message: "Resume analysis history fetched successfully",
        history
      });
    } catch (error) {
       console.error("RESUME HISTORY ERROR:", error);
      return res.status(500).json({
        message: "Something went wrong. Please try again later."
      });
    }
  }
);

// GET: Fetch one complete resume analysis
router.get(
  "/history/:id",
  authenticateUser,
  isStudent,
  async (req, res) => {
    try {
      const analysis = await getResumeAnalysisById(
        req.params.id,
        req.user.id
      );

      if (!analysis) {
        return res.status(404).json({
          message: "Resume analysis not found."
        });
      }

      return res.status(200).json({
        message: "Resume analysis fetched successfully",
        analysis
      });
    } catch (error) {
       console.error("RESUME DETAIL ERROR:", error);
      return res.status(500).json({
        message: "Something went wrong. Please try again later."
      });
    }
  }
);

// POST: Upload and analyze resume
router.post(
  "/analyze",
  authenticateUser,
  isStudent,
  handleResumeUpload,
  async (req, res) => {
    try {
      if (!req.file) {
        return res.status(400).json({
          message: "Please upload a resume."
        });
      }

      const extractedText = await extractResumeText(req.file.buffer);
      const analysis = await analyzeResume(extractedText);

      const analysisId = await saveResumeAnalysis(
        req.user.id,
        req.file.originalname,
        analysis
      );

      return res.status(200).json({
          message: "Resume analyzed and saved successfully",
          analysisId,
          filename: req.file.originalname,
          analysis
        });
    } catch (error) {
      console.error("RESUME ANALYSIS ERROR:", error);

      return res.status(500).json({
        message: "Something went wrong. Please try again later."
      });
    }
  }
);

export default router;

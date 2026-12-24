
import db from "../config/db.js";

// Save resume analysis
export const saveResumeAnalysis = async (
  userId,
  filename,
  analysis
) => {
  const query = `
    INSERT INTO resume_analyses (
      user_id,
      filename,
      overall_score,
      summary,
      skills,
      strengths,
      missing_skills,
      suggestions,
      suitable_roles
    )
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
  `;

  const values = [
    userId,
    filename,
    analysis.overallScore,
    analysis.summary,
    JSON.stringify(analysis.skills),
    JSON.stringify(analysis.strengths),
    JSON.stringify(analysis.missingSkills),
    JSON.stringify(analysis.suggestions),
    JSON.stringify(analysis.suitableRoles)
  ];

  const [result] = await db.execute(query, values);

  return result.insertId;
};

// Get all resume analyses for a student
export const getResumeAnalysisHistory = async (userId) => {
  const query = `
    SELECT
      id,
      filename,
      overall_score,
      summary,
      created_at
    FROM resume_analyses
    WHERE user_id = ?
    ORDER BY created_at DESC
  `;

  const [rows] = await db.execute(query, [userId]);

  return rows;
};

// Get complete details of one resume analysis
export const getResumeAnalysisById = async (
  analysisId,
  userId
) => {
  const query = `
    SELECT *
    FROM resume_analyses
    WHERE id = ? AND user_id = ?
  `;

  const [rows] = await db.execute(query, [
    analysisId,
    userId
  ]);

  return rows[0] || null;
};

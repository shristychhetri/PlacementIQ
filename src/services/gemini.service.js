
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY
});

const delay = (ms) =>
  new Promise((resolve) => setTimeout(resolve, ms));

const isRetryableError = (error) => {
  const status = error.status || error.statusCode;

  return [429, 500, 502, 503, 504].includes(Number(status));
};

export const analyzeResume = async (resumeText) => {
  if (!resumeText || !resumeText.trim()) {
    throw new Error("Resume text is empty.");
  }

  let response;

  for (let attempt = 1; attempt <= 3; attempt++) {
    try {
      response = await ai.models.generateContent({
        model: "gemini-3.5-flash-lite",
        contents: `
Analyze the following resume and return a structured assessment.

Return ONLY valid JSON. Do not include Markdown formatting or code fences.

Use this exact JSON structure:

{
  "overallScore": 0,
  "summary": "",
  "skills": [],
  "strengths": [],
  "missingSkills": [],
  "suggestions": [],
  "suitableRoles": []
}

Rules:
- overallScore must be between 0 and 100.
- Evaluate skills based only on evidence in the resume.
- Do not invent experience, achievements, or qualifications.
- Make suggestions specific and actionable.
- Recommend realistic entry-level roles.

Resume:
${resumeText}
`
      });

      break;

    } catch (error) {
      console.error(`Gemini API attempt ${attempt} failed:`, error.message);

      if (!isRetryableError(error) || attempt === 3) {
        throw new Error(
          "Resume analysis service is temporarily unavailable. Please try again later."
        );
      }

      await delay(1500 * attempt);
    }
  }

  if (!response?.text) {
    throw new Error("Gemini returned an empty response.");
  }

  try {
    const analysis = JSON.parse(response.text);

    if (
      typeof analysis.overallScore !== "number" ||
      analysis.overallScore < 0 ||
      analysis.overallScore > 100 ||
      typeof analysis.summary !== "string" ||
      !Array.isArray(analysis.skills) ||
      !Array.isArray(analysis.strengths) ||
      !Array.isArray(analysis.missingSkills) ||
      !Array.isArray(analysis.suggestions) ||
      !Array.isArray(analysis.suitableRoles)
    ) {
      throw new Error("Invalid analysis structure.");
    }

    return analysis;

  } catch (error) {
    console.error("Gemini response validation failed:", error.message);

    throw new Error(
      "Unable to process the AI analysis. Please try uploading your resume again."
    );
  }
};

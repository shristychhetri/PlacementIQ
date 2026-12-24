
import { useState } from "react";
import API from "../services/api";

function ResumeAnalyzer() {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [analysis, setAnalysis] = useState(null);

  const handleAnalyze = async () => {
    if (!file) {
      setError("Please select a PDF resume.");
      return;
    }

    const formData = new FormData();
    formData.append("resume", file);

    try {
      setLoading(true);
      setError("");
      setAnalysis(null);

      const response = await API.post(
        "/api/resume/analyze",
        formData
      );

      setAnalysis(response.data.analysis);
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Resume analysis failed. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="resume-analyzer">
      <h1>AI Resume Analyzer</h1>
      <p>
        Upload your resume and get an AI-powered assessment
        with personalized career recommendations.
      </p>
      <button onClick={() => window.location.href = "/resume-history"}>
  View Previous Analyses
</button>

      <div className="resume-upload-box">
        <h2>Upload Your Resume</h2>
        <p>Upload your resume in PDF format (maximum 5 MB).</p>

        <input
          type="file"
          accept=".pdf,application/pdf"
          onChange={(e) => {
  const selectedFile = e.target.files[0];

  setFile(null);
  setError("");
  setAnalysis(null);

  if (!selectedFile) return;

  if (
    selectedFile.type !== "application/pdf" ||
    !selectedFile.name.toLowerCase().endsWith(".pdf")
  ) {
    setError("Only PDF files are allowed.");
    e.target.value = "";
    return;
  }

  if (selectedFile.size > 5 * 1024 * 1024) {
    setError("Resume file size must not exceed 5 MB.");
    e.target.value = "";
    return;
  }

  setFile(selectedFile);
}}
        />

        {file && (
          <p className="selected-file">
            Selected file: {file.name}
          </p>
        )}

        <button onClick={handleAnalyze} disabled={loading}>
          {loading ? "Analyzing Resume..." : "Analyze Resume"}
        </button>

        {error && <p className="error-message">{error}</p>}
      </div>

      {analysis && (
        <div className="resume-results">
          <h2>Resume Analysis Results</h2>

          <div className="resume-score-card">
            <h3>Overall Resume Score</h3>
            <div className="resume-score">
              {analysis.overallScore}/100
            </div>
          </div>

          <div className="resume-result-card">
            <h3>Professional Summary</h3>
            <p>{analysis.summary}</p>
          </div>

          <div className="resume-result-card">
            <h3>Technical Skills</h3>
            <div className="resume-tags">
              {analysis.skills?.map((skill, index) => (
                <span key={index}>{skill}</span>
              ))}
            </div>
          </div>

          <div className="resume-result-card">
            <h3>Strengths</h3>
            <ul>
              {analysis.strengths?.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>
          </div>

          <div className="resume-result-card">
            <h3>Missing Skills</h3>
            <ul>
              {analysis.missingSkills?.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>
          </div>

          <div className="resume-result-card">
            <h3>Suggestions for Improvement</h3>
            <ul>
              {analysis.suggestions?.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>
          </div>

          <div className="resume-result-card">
            <h3>Suitable Job Roles</h3>
            <div className="resume-tags">
              {analysis.suitableRoles?.map((role, index) => (
                <span key={index}>{role}</span>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default ResumeAnalyzer;

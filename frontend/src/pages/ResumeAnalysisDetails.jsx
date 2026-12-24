
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import API from "../services/api";

function ResumeAnalysisDetails() {
  const { id } = useParams();

  const [analysis, setAnalysis] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchAnalysis = async () => {
      try {
        const response = await API.get(`/api/resume/history/${id}`);
        setAnalysis(response.data.analysis);
        console.log("Fetched analysis:", response.data.analysis);
      } catch (err) {
        setError(
          err.response?.data?.message ||
          "Failed to fetch resume analysis."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchAnalysis();
  }, [id]);

  if (loading) {
    return <p>Loading analysis...</p>;
  }

  if (error) {
    return <p className="error-message">{error}</p>;
  }

  if (!analysis) {
    return <p>No analysis found.</p>;
  }

  return (
    <div className="resume-analyzer">
      <h1>Resume Analysis Details</h1>
      <p>File: {analysis.filename}</p>

      <div className="resume-results">
        <div className="resume-score-card">
          <h3>Overall Resume Score</h3>
          <div className="resume-score">
            {analysis.overall_score}/100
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
            {analysis.missing_skills?.map((item, index) => (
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
            {analysis.suitable_roles?.map((role, index) => (
              <span key={index}>{role}</span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default ResumeAnalysisDetails;

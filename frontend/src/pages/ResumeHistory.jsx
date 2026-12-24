
import { useEffect, useState } from "react";
import API from "../services/api";

function ResumeHistory() {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchHistory = async () => {
      try {
        const response = await API.get("/api/resume/history");
        setHistory(response.data.history);
      } catch (err) {
        setError(
          err.response?.data?.message ||
          "Failed to fetch resume analysis history."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchHistory();
  }, []);

  if (loading) {
    return <p>Loading resume history...</p>;
  }

  return (
    <div className="resume-history">
      <h1>Resume Analysis History</h1>
      <p>View your previously analyzed resumes and their scores.</p>

      {error && <p className="error-message">{error}</p>}

      {!error && history.length === 0 && (
        <p>No previous resume analyses found.</p>
      )}

      <div className="resume-history-list">
        {history.map((item) => (
          <div className="resume-history-card" key={item.id}>
            <h3>{item.filename}</h3>

            <p>
              Score: <strong>{item.overall_score}/100</strong>
            </p>

            <p>
              Analyzed on:{" "}
              {new Date(item.created_at).toLocaleDateString()}
            </p>

            <p>{item.summary}</p>
            <button
              onClick={() => window.location.href = `/resume-history/${item.id}`}
            >
              View Analysis
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ResumeHistory;

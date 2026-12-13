
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

function MockInterviews() {
  const navigate = useNavigate();

  const [interviews, setInterviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchInterviews = async () => {
      try {
        const response = await API.get("/mock-interviews/me");
        setInterviews(response.data);
      } catch (err) {
        setError(
          err.response?.data?.message ||
          "Unable to load your interviews."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchInterviews();
  }, []);

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  };

  return (
    <div className="mock-interviews-page">
      <header className="mock-interviews-header">
        <div>
          <h1>My Mock Interviews</h1>
          <p>View your upcoming interview schedule.</p>
        </div>

        <button onClick={() => navigate("/student")}>
          Back to Dashboard
        </button>
      </header>

      {loading && <p>Loading your interviews...</p>}

      {error && <p className="interview-error">{error}</p>}

      {!loading && !error && interviews.length === 0 && (
        <div className="no-interviews">
          <h2>No Interviews Scheduled</h2>
          <p>
            You don't have any mock interviews scheduled yet.
            Check back later!
          </p>
        </div>
      )}

      {!loading && interviews.length > 0 && (
        <div className="student-interview-list">
          {interviews.map((interview, index) => (
            <div className="student-interview-card" key={index}>
              <h2>{interview.company_name}</h2>

              <p>
                <strong>Interview Date:</strong>{" "}
                {formatDate(interview.interview_date)}
              </p>

              <p>
                <strong>Interview Time:</strong>{" "}
                {interview.interview_time}
              </p>

              <span className="interview-status">
                Scheduled
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default MockInterviews;

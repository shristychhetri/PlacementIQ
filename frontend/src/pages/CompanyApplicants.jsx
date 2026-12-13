
import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import API from "../services/api";

function CompanyApplicants() {
  const { companyId } = useParams();
  const navigate = useNavigate();

  const [applicants, setApplicants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [schedulingId, setSchedulingId] = useState(null);
  const [interviewDate, setInterviewDate] = useState("");
  const [interviewTime, setInterviewTime] = useState("");
  const [scheduleMessage, setScheduleMessage] = useState("");
  const [scheduleError, setScheduleError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const fetchApplicants = async () => {
    try {
      const response = await API.get(
        `/applications/company/${companyId}`
      );

      setApplicants(response.data.applicants);
      setError("");
    } catch (err) {
      console.error(err.response?.data || err.message);
      setError("Unable to fetch applicants.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchApplicants();
  }, [companyId]);

  // Update application status
  const handleStatusChange = async (applicationId, status) => {
    try {
      await API.put(`/applications/${applicationId}/status`, {
        application_status: status,
      });

      setApplicants((previous) =>
        previous.map((app) =>
          app.id === applicationId
            ? { ...app, application_status: status }
            : app
        )
      );
    } catch (err) {
      alert(
        err.response?.data?.message ||
        "Unable to update application status."
      );
    }
  };

  // Open interview scheduling form
  const openScheduleForm = (studentId) => {
    setSchedulingId(studentId);
    setInterviewDate("");
    setInterviewTime("");
    setScheduleMessage("");
    setScheduleError("");
  };

  // Schedule interview
  const handleScheduleInterview = async (e) => {
    e.preventDefault();

    try {
      setSubmitting(true);
      setScheduleMessage("");
      setScheduleError("");

      const response = await API.post("/mock-interviews", {
        student_id: schedulingId,
        company_id: Number(companyId),
        interview_date: interviewDate,
        interview_time: interviewTime,
      });

      setScheduleMessage(
        response.data.message || "Interview scheduled successfully!"
      );

      setSchedulingId(null);
      setInterviewDate("");
      setInterviewTime("");
    } catch (err) {
      setScheduleError(
        err.response?.data?.message ||
        "Unable to schedule interview."
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <p>Loading applicants...</p>;
  if (error) return <p>{error}</p>;

  return (
    <div className="applicants-page">
      <button onClick={() => navigate("/coordinator")}>
        ← Back to Dashboard
      </button>

      <h1>Company Applicants</h1>
      <p>Review students who applied for this company.</p>

      <h3>Total Applicants: {applicants.length}</h3>

      {scheduleMessage && (
        <p className="interview-success">{scheduleMessage}</p>
      )}

      {scheduleError && (
        <p className="interview-error">{scheduleError}</p>
      )}

      {applicants.length === 0 ? (
        <p>No students have applied yet.</p>
      ) : (
        <div className="applicants-list">
          {applicants.map((applicant) => (
            <div className="applicant-card" key={applicant.id}>
              <h2>{applicant.name}</h2>

              <p>
                <strong>Email:</strong> {applicant.email}
              </p>

              <p>
                <strong>Company:</strong> {applicant.company_name}
              </p>

              <p>
                <strong>Job Role:</strong> {applicant.job_role}
              </p>

              <p>
                <strong>Applied On:</strong>{" "}
                {new Date(applicant.applied_on).toLocaleDateString("en-IN")}
              </p>

              <label>Application Status</label>

              <select
                value={applicant.application_status}
                onChange={(e) =>
                  handleStatusChange(applicant.id, e.target.value)
                }
              >
                <option value="Applied">Applied</option>
                <option value="Under Review">Under Review</option>
                <option value="Shortlisted">Shortlisted</option>
                <option value="Selected">Selected</option>
                <option value="Rejected">Rejected</option>
              </select>

              <button
                className="schedule-interview-btn"
                onClick={() => openScheduleForm(applicant.student_id)}
                disabled={applicant.application_status === "Rejected"}
              >
                Schedule Interview
              </button>

              {schedulingId === applicant.student_id && (
                <form
                  className="interview-schedule-form"
                  onSubmit={handleScheduleInterview}
                >
                  <h3>Schedule Mock Interview</h3>

                  <label>Interview Date</label>
                  <input
                    type="date"
                    value={interviewDate}
                    min={new Date().toLocaleDateString("en-CA")}
                    onChange={(e) => setInterviewDate(e.target.value)}
                    required
                  />

                  <label>Interview Time</label>
                  <input
                    type="time"
                    value={interviewTime}
                    onChange={(e) => setInterviewTime(e.target.value)}
                    required
                  />

                  <button type="submit" disabled={submitting}>
                    {submitting ? "Scheduling..." : "Confirm Interview"}
                  </button>

                  <button
                    type="button"
                    onClick={() => setSchedulingId(null)}
                  >
                    Cancel
                  </button>
                </form>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default CompanyApplicants;

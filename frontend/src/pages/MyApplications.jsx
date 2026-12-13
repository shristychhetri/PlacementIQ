
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

function MyApplications() {
  const navigate = useNavigate();

  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchApplications = async () => {
    try {
      const response = await API.get("/applications");
      setApplications(response.data.applications);
      setError("");
    } catch (err) {
      console.error(err.response?.data || err.message);
      setError("Unable to fetch your applications.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchApplications();
  }, []);

  const handleWithdraw = async (applicationId) => {
    const confirmed = window.confirm(
      "Are you sure you want to withdraw this application?"
    );

    if (!confirmed) return;

    try {
      await API.delete(`/applications/${applicationId}`);

      setApplications((previous) =>
        previous.filter((app) => app.id !== applicationId)
      );
    } catch (err) {
      alert(
        err.response?.data?.message || "Unable to withdraw application."
      );
    }
  };

  const getStatusClass = (status) => {
    return status.toLowerCase().replaceAll(" ", "-");
  };

  if (loading) {
    return <p>Loading your applications...</p>;
  }

  if (error) {
    return <p>{error}</p>;
  }

  return (
    <div className="my-applications-page">
      <div className="applications-header">
        <button onClick={() => navigate("/student")}>
          ← Back to Dashboard
        </button>

        <h1>My Applications</h1>
        <p>Track the progress of your placement applications.</p>
      </div>

      <div className="applications-summary">
        <h3>Total Applications: {applications.length}</h3>
      </div>

      {applications.length === 0 ? (
        <div className="no-applications">
          <h2>No applications yet</h2>
          <p>Explore available companies and apply for opportunities.</p>

          <button onClick={() => navigate("/student")}>
            Explore Companies
          </button>
        </div>
      ) : (
        <div className="applications-list">
          {applications.map((app) => (
            <div className="application-card" key={app.id}>
              <div className="application-card-header">
                <div>
                  <h2>{app.company_name}</h2>
                  <h4>{app.job_role}</h4>
                </div>

                <span
                  className={`application-status ${getStatusClass(
                    app.application_status
                  )}`}
                >
                  {app.application_status}
                </span>
              </div>

              <div className="application-details">
                <p><strong>Package:</strong> {app.package}</p>
                <p><strong>Location:</strong> {app.job_location}</p>
                <p><strong>Work Mode:</strong> {app.work_mode}</p>
                <p>
                  <strong>Applied On:</strong>{" "}
                  {new Date(app.applied_on).toLocaleDateString("en-IN")}
                </p>
              </div>

              <button
                className="withdraw-btn"
                onClick={() => handleWithdraw(app.id)}
              >
                Withdraw Application
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default MyApplications;

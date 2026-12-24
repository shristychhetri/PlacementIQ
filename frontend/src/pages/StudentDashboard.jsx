
import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import API from "../services/api";

function StudentDashboard() {
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user"));

  const [companies, setCompanies] = useState([]);
  const [dashboard, setDashboard] = useState({});
  const [upcomingInterviews, setUpcomingInterviews] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const [companyResponse, dashboardResponse, interviewResponse] =
          await Promise.all([
            API.get("/companies"),
            API.get("/dashboard"),
            API.get("/mock-interviews/me"),
          ]);

        setCompanies(companyResponse.data.companies);
        setDashboard(dashboardResponse.data);
        setUpcomingInterviews(
          Array.isArray(interviewResponse.data)
            ? interviewResponse.data.length
            : 0
        );
      } catch (error) {
        console.error(
          error.response?.data || error.message
        );
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  return (
    <div className="student-dashboard">
      <aside className="sidebar">
        <h2>PlacementIQ</h2>

        <nav>
          <button onClick={() => navigate("/student")}>
            Dashboard
          </button>

          <button onClick={() => {
            document.querySelector(".companies-section")?.scrollIntoView({
              behavior: "smooth"
            });
          }}>
            Companies
          </button>

          <button onClick={() => navigate("/my-applications")}>
            My Applications
          </button>

          <button onClick={() => navigate("/mock-interviews")}>
            Mock Interviews
          </button>

          <button onClick={() => navigate("/profile")}>
            My Profile
          </button>

                  <button onClick={() => navigate("/resume-analyzer")}>
          AI Resume Analyzer
        </button>
        </nav>
      </aside>

      <main className="dashboard-main">
        <header className="dashboard-header">
          <div>
            <h1>Student Dashboard</h1>
            <p>
              Welcome back, {user?.name || "Student"}!
              Here's your placement overview.
            </p>
          </div>

          <button
            onClick={() => {
              localStorage.removeItem("token");
              localStorage.removeItem("user");
              navigate("/");
            }}
          >
            Logout
          </button>
        </header>

        <section className="stats-container">
          <div className="stat-card">
            <h3>Available Companies</h3>
            <h2>{loading ? "--" : dashboard.totalCompanies ?? 0}</h2>
          </div>

          <div className="stat-card">
            <h3>My Applications</h3>
            <h2>{loading ? "--" : dashboard.appliedCompanies ?? 0}</h2>
          </div>

          <div className="stat-card">
            <h3>Upcoming Interviews</h3>
            <h2>{loading ? "--" : upcomingInterviews}</h2>
          </div>

          <div className="stat-card">
            <h3>Shortlisted</h3>
            <h2>{loading ? "--" : dashboard.shortlisted ?? 0}</h2>
          </div>
        </section>

        <section className="companies-section">
          <h2>Recently Added Companies</h2>
          <p>Explore the latest placement opportunities.</p>

          {loading ? (
            <p>Loading companies...</p>
          ) : companies.length === 0 ? (
            <p>No companies available yet.</p>
          ) : (
            <div className="company-list">
              {companies.map((company) => (
                <div
                  className="company-card"
                  key={company.id}
                  onClick={() => navigate(`/companies/${company.id}`)}
                  style={{ cursor: "pointer" }}
                >
                  <h3>{company.company_name}</h3>
                  <p>{company.job_role}</p>
                  <p>Package: {company.package}</p>
                  <p>Location: {company.job_location}</p>
                  <p>Work Mode: {company.work_mode}</p>

                  <p>
                    Last Date:{" "}
                    {new Date(company.last_date_to_apply).toLocaleDateString(
                      "en-IN",
                      {
                        day: "2-digit",
                        month: "short",
                        year: "numeric",
                      }
                    )}
                  </p>
                </div>
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}

export default StudentDashboard;

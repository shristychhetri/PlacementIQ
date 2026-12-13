
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

function CoordinatorDashboard() {
  const [companies, setCompanies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const navigate = useNavigate();
  const [dashboard, setDashboard] = useState({});

  const initialForm = {
    company_name: "",
    job_role: "",
    package: "",
    job_location: "",
    work_mode: "",
    eligibility_criteria: "",
    job_description: "",
    last_date_to_apply: "",
  };

  const [formData, setFormData] = useState(initialForm);

  // Fetch all companies
  const fetchCompanies = async () => {
  try {
    setLoading(true);

    const [companyResponse, dashboardResponse] = await Promise.all([
      API.get("/companies"),
      API.get("/dashboard/coordinator"),
    ]);

    setCompanies(companyResponse.data.companies);
    setDashboard(dashboardResponse.data);
    setError("");
  } catch (err) {
    setError(err.response?.data?.message || "Unable to fetch dashboard data.");
  } finally {
    setLoading(false);
  }
};
useEffect(() => {
  fetchCompanies();
}, []);

  // Handle form input changes
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Open form for adding a company
  const handleAdd = () => {
    setEditingId(null);
    setFormData(initialForm);
    setShowForm(true);
  };

  // Open form for editing a company
  const handleEdit = async (id) => {
    try {
      const response = await API.get(`/companies/${id}`);
      const company = response.data.company;

      setFormData({
        company_name: company.company_name || "",
        job_role: company.job_role || "",
        package: company.package || "",
        job_location: company.job_location || "",
        work_mode: company.work_mode || "",
        eligibility_criteria: company.eligibility_criteria || "",
        job_description: company.job_description || "",
        last_date_to_apply: company.last_date_to_apply
          ? new Date(company.last_date_to_apply).toLocaleDateString("en-CA")
          : "",
      });

      setEditingId(id);
      setShowForm(true);
    } catch (err) {
      alert(err.response?.data?.message || "Unable to fetch company details.");
    }
  };

  // Add or update a company
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (editingId) {
        await API.put(`/companies/${editingId}`, formData);
        alert("Company updated successfully!");
      } else {
        await API.post("/companies", formData);
        alert("Company added successfully!");
      }

      setShowForm(false);
      setFormData(initialForm);
      setEditingId(null);
      fetchCompanies();
    } catch (err) {
      alert(err.response?.data?.message || "Something went wrong.");
    }
  };

  // Delete a company
  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this company?"
    );

    if (!confirmed) return;

    try {
      await API.delete(`/companies/${id}`);
      alert("Company deleted successfully!");
      fetchCompanies();
    } catch (err) {
      alert(err.response?.data?.message || "Unable to delete company.");
    }
  };

  const handleCancel = () => {
    setShowForm(false);
    setEditingId(null);
    setFormData(initialForm);
  };

  return (
    <div className="coordinator-page">

      <header className="coordinator-header">
        <div>
          <h1>PlacementIQ</h1>
          <p>Coordinator Dashboard</p>
        </div>

        
          <div className="coordinator-header-actions">
  <button
    className="coordinator-add-btn"
    onClick={handleAdd}
  >
    + Add Company
  </button>

  <button
    className="logout-btn"
    onClick={() => {
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      navigate("/");
    }}
  >
    Logout
  </button>
</div>
      </header>

      <main className="coordinator-main">
        <div className="coordinator-welcome">
          <h2>Welcome, Coordinator!</h2>
          <p>Manage placement opportunities and company listings.</p>
        </div>

        <div className="coordinator-stats">
  <div className="coordinator-stat-card">
    <h3>Total Students</h3>
    <p>{loading ? "--" : dashboard.totalStudents ?? 0}</p>
  </div>

  <div className="coordinator-stat-card">
    <h3>Total Companies</h3>
    <p>{loading ? "--" : dashboard.totalCompanies ?? 0}</p>
  </div>

  <div className="coordinator-stat-card">
    <h3>Total Applications</h3>
    <p>{loading ? "--" : dashboard.totalApplications ?? 0}</p>
  </div>

  <div className="coordinator-stat-card">
    <h3>Shortlisted</h3>
    <p>{loading ? "--" : dashboard.shortlisted ?? 0}</p>
  </div>

  <div className="coordinator-stat-card">
    <h3>Selected</h3>
    <p>{loading ? "--" : dashboard.selected ?? 0}</p>
  </div>
</div>

        {showForm && (
          <section className="coordinator-form-card">
            <h2>{editingId ? "Edit Company" : "Add New Company"}</h2>

            <form onSubmit={handleSubmit}>
              <div className="coordinator-form-grid">
                <input
                  name="company_name"
                  placeholder="Company Name"
                  value={formData.company_name}
                  onChange={handleChange}
                  required
                />

                <input
                  name="job_role"
                  placeholder="Job Role"
                  value={formData.job_role}
                  onChange={handleChange}
                  required
                />

                <input
                  name="package"
                  placeholder="Package"
                  value={formData.package}
                  onChange={handleChange}
                  required
                />

                <input
                  name="job_location"
                  placeholder="Job Location"
                  value={formData.job_location}
                  onChange={handleChange}
                  required
                />

                <select
                  name="work_mode"
                  value={formData.work_mode}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select Work Mode</option>
                  <option value="On-site">On-site</option>
                  <option value="Remote">Remote</option>
                  <option value="Hybrid">Hybrid</option>
                </select>

                <input
                  type="date"
                  name="last_date_to_apply"
                  value={formData.last_date_to_apply}
                  onChange={handleChange}
                  required
                />

                <textarea
                  name="eligibility_criteria"
                  placeholder="Eligibility Criteria"
                  value={formData.eligibility_criteria}
                  onChange={handleChange}
                  required
                />

                <textarea
                  name="job_description"
                  placeholder="Job Description"
                  value={formData.job_description}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="coordinator-form-actions">
                <button type="submit">
                  {editingId ? "Update Company" : "Save Company"}
                </button>

                <button type="button" onClick={handleCancel}>
                  Cancel
                </button>
              </div>
            </form>
          </section>
        )}

        <section className="coordinator-companies">
          <div className="coordinator-section-heading">
            <h2>Manage Companies</h2>
            <button onClick={fetchCompanies}>Refresh</button>
          </div>

          {loading ? (
            <p>Loading companies...</p>
          ) : error ? (
            <p className="coordinator-error">{error}</p>
          ) : companies.length === 0 ? (
            <p>No companies added yet.</p>
          ) : (
            <div className="coordinator-company-list">
              {companies.map((company) => (
                <div className="coordinator-company-card" key={company.id}>
                  <div>
                    <h3>{company.company_name}</h3>
                    <p>{company.job_role}</p>
                    <p>
                      {company.package} · {company.job_location}
                    </p>
                    <p>Work Mode: {company.work_mode}</p>
                    <p>
                      Last Date:{" "}
                      {new Date(company.last_date_to_apply).toLocaleDateString(
                        "en-IN"
                      )}
                    </p>
                  </div>

                  <div className="coordinator-company-actions">
  <button onClick={() => handleEdit(company.id)}>
    Edit
  </button>

  <button
    onClick={() =>
      navigate(`/coordinator/company/${company.id}/applicants`)
    }
  >
    View Applicants
  </button>

  <button onClick={() => handleDelete(company.id)}>
    Delete
  </button>
</div>
                </div>
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}

export default CoordinatorDashboard;

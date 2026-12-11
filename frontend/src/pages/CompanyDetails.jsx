
import { useParams, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import API from "../services/api";

function CompanyDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [company, setCompany] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchCompanyDetails = async () => {
    try {
      const response = await API.get(`/companies/${id}`);
      setCompany(response.data.company);
    } catch (error) {
      console.error(error.response?.data || error.message);
      setError("Unable to fetch company details.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCompanyDetails();
  }, [id]);

  if (loading) {
    return <p>Loading company details...</p>;
  }

  if (error) {
    return <p>{error}</p>;
  }

  if (!company) {
    return <p>Company not found.</p>;
  }

  return (
    <div className="company-details-page">

      <button onClick={() => navigate("/student")}>
  <span>←</span> Back to Dashboard
</button>
      <div className="company-details-card">

        <h1>{company.company_name}</h1>

        <h3>{company.job_role}</h3>

        <div className="company-info">
          <p><strong>Package:</strong> {company.package}</p>
          <p><strong>Location:</strong> {company.job_location}</p>
          <p><strong>Work Mode:</strong> {company.work_mode}</p>
          <p>
            <strong>Last Date to Apply:</strong>{" "}
            {new Date(company.last_date_to_apply).toLocaleDateString(
              "en-IN",
              { day: "2-digit", month: "short", year: "numeric" }
            )}
          </p>
        </div>

        <div className="company-description">
          <h2>Job Description</h2>
          <p>{company.job_description}</p>
        </div>

        <div className="company-eligibility">
          <h2>Eligibility Criteria</h2>
          <p>{company.eligibility_criteria}</p>
        </div>

      </div>
    </div>
  );
}

export default CompanyDetails;

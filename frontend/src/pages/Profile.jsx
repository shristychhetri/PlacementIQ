
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

function Profile() {
  const navigate = useNavigate();

  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const response = await API.get("/profile");
        setProfile(response.data);
      } catch (err) {
        setError(
          err.response?.data?.message || "Unable to load profile."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, []);

  if (loading) return <p>Loading profile...</p>;

  if (error) {
    return <div className="profile-error">{error}</div>;
  }

  return (
    <div className="profile-page">
      <div className="profile-header">
        <div>
          <h1>My Profile</h1>
          <p>View your personal and academic details.</p>
        </div>

        <button onClick={() => navigate("/student")}>
          Back to Dashboard
        </button>
      </div>

      {profile && (
        <div className="profile-card">
          <div className="profile-avatar">
            {profile.name?.charAt(0).toUpperCase()}
          </div>

          <h2>{profile.name}</h2>
          <span className="profile-role">Student</span>

          <div className="profile-details">
            <div>
              <label>Full Name</label>
              <p>{profile.name}</p>
            </div>

            <div>
              <label>Email Address</label>
              <p>{profile.email}</p>
            </div>

            <div>
              <label>College</label>
              <p>{profile.college || "Not provided"}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Profile;

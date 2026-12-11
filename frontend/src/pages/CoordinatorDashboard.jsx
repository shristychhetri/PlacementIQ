function CoordinatorDashboard() {
  return (
    <div className="dashboard">
      <h1>Welcome to PlacementIQ</h1>
      <p>Coordinator Dashboard</p>

      <div className="dashboard-content">
        <h2>Placement Management</h2>

        <p>Add and manage companies.</p>
        <button>Manage Companies</button>

        <p>View student applications.</p>
        <button>View Applications</button>

        <p>Schedule mock interviews.</p>
        <button>Manage Mock Interviews</button>
      </div>
    </div>
  );
}

export default CoordinatorDashboard;
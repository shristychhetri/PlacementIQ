
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./pages/login";
import StudentDashboard from "./pages/StudentDashboard";
import CoordinatorDashboard from "./pages/CoordinatorDashboard";
import CompanyDetails from "./pages/CompanyDetails";
import MyApplications from "./pages/MyApplications";
import ProtectedRoute from "./components/ProtectedRoute";
import CompanyApplicants from "./pages/CompanyApplicants";
import MockInterviews from "./pages/MockInterviews";
import Profile from "./pages/Profile";
import ResumeAnalyzer from "./pages/ResumeAnalyzer";
import ResumeHistory from "./pages/ResumeHistory";
import ResumeAnalysisDetails from "./pages/ResumeAnalysisDetails";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />

        <Route
          path="/student"
          element={
            <ProtectedRoute allowedRole="student">
              <StudentDashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/coordinator"
          element={
            <ProtectedRoute allowedRole="coordinator">
              <CoordinatorDashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/companies/:id"
          element={
            <ProtectedRoute allowedRole="student">
              <CompanyDetails />
            </ProtectedRoute>
          }
        />

        <Route
          path="/my-applications"
          element={
            <ProtectedRoute allowedRole="student">
              <MyApplications />
            </ProtectedRoute>
          }
        />

        {/* ADD THE NEW ROUTE HERE */}
        <Route
          path="/coordinator/company/:companyId/applicants"
          element={
            <ProtectedRoute allowedRole="coordinator">
              <CompanyApplicants />
            </ProtectedRoute>
          }
        />

        <Route
  path="/mock-interviews"
  element={
    <ProtectedRoute allowedRole="student">
      <MockInterviews />
    </ProtectedRoute>
  }
/>

<Route
  path="/profile"
  element={
    <ProtectedRoute allowedRole="student">
      <Profile />
    </ProtectedRoute>
  }
/>
<Route
  path="/resume-analyzer"
  element={
    <ProtectedRoute allowedRole="student">
      <ResumeAnalyzer />
    </ProtectedRoute>
  }
/>
<Route
  path="/resume-history"
  element={
    <ProtectedRoute allowedRole="student">
      <ResumeHistory />
    </ProtectedRoute>
  }
/>
<Route
  path="/resume-history/:id"
  element={
    <ProtectedRoute allowedRole="student">
      <ResumeAnalysisDetails />
    </ProtectedRoute>
  }
/>
      </Routes>
    </BrowserRouter>
  );
}

export default App;

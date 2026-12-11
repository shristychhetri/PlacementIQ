import { useState } from "react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";

function Login() {
 
const[email, setEmail] = useState("");
const[password, setPassword] = useState("");
  const navigate = useNavigate();
const handleLogin = async (e) => {
  e.preventDefault();
    console.log("LOGIN BUTTON CLICKED");
  try {
  const response = await API.post("/auth/login", {
    email,
    password
  });
  const { token, user } = response.data;

localStorage.setItem("token", token);
localStorage.setItem("user", JSON.stringify(user));

if (user.role === "student") {
  navigate("/student");
} 
else if (user.role === "coordinator") {
  navigate("/coordinator");
}

  } catch (error) {
    console.log(error.response?.data || error.message);
  }
};
return (
  <div className="login-page">
      <div className="login-container">

        <div className="login-left">
          <h1>PlacementIQ</h1>
          <p>
            Your campus placement journey, organized in one place.
          </p>
        </div>

        <div className="login-card">
          <h2>Welcome Back</h2>
          <p className="login-subtitle">
            Login to continue to PlacementIQ
          </p>

  <form onSubmit={handleLogin}>

            <div className="input-group">
              <label>Email</label>
<input
  type="email"
  value={email}
  onChange={(e) => {
    setEmail(e.target.value)
  }}
/>
       </div>
<div className="input-group">
  <label>Password</label>
  <input
    type="password"
    placeholder="Enter your password"
    value={password}
    onChange={(e) => {
      setPassword(e.target.value);
    }}
  />
</div>
   <button type="submit">Login</button>
            </form>
        </div>
      </div>
    </div>
  );
}

export default Login;


import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import {
  FaEnvelope,
  FaLock,
  FaEye,
  FaEyeSlash,
  FaJava,
  FaRobot,
  FaBug,
  FaCode,
  FaArrowRight,
  FaChartLine,
  FaBolt,
  FaTools,
} from "react-icons/fa";

import "../styles/Login.css";

function Login() {
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);
const [email, setEmail] = useState("");
const [password, setPassword] = useState("");
const handleLogin = async (e) => {
  e.preventDefault();

  try {

    const response = await axios.post(
      "http://localhost:8080/api/users/login",
      {
        email,
        password,
      }
    );

    if (response.data === "Login Successful") {

      localStorage.setItem("isLoggedIn", "true");

      navigate("/dashboard");

    } else {

      alert(response.data);

    }

  } catch (error) {

    alert("Login Failed");

    console.log(error);

  }
};
  return (
    <div className="login-page">

      {/* Background Blur */}
      <div className="circle circle1"></div>
      <div className="circle circle2"></div>

      <div className="glass-container">

        {/* ================= LEFT ================= */}
<div className="left-card">

    <h1>Welcome to CodeForge</h1><br/>

    <p className="project-description">
        CodeForge is an AI-powered platform that helps developers identify, analyze, and fix programming errors across multiple languages. Write, test, and debug your code with intelligent suggestions, detailed error explanations, and real-time feedback.
    </p><br/>

    <div className="login-features">

        <div className="login-feature">
            <FaRobot />&nbsp;&nbsp;
            <span>AI-Powered Error Analysis</span>
        </div><br/>

        <div className="login-feature">
            <FaTools />&nbsp;&nbsp;
            <span>Supports Java, Python, C, C++ & JavaScript</span>
        </div><br/>
         <div className="login-feature">
            <FaBolt />&nbsp;&nbsp;
            <span>Real-Time Code Execution</span>
        </div><br/>
         <div className="login-feature">
            <FaBug />&nbsp;&nbsp;
            <span>Smart Debugging Suggestions</span>
        </div><br/>

        <div className="login-feature">
            <FaChartLine />&nbsp;&nbsp;
            <span>Improve Coding Skills</span>
        </div><br/>

    </div>

</div>
       
        {/* ================= RIGHT ================= */}

        <div className="right-card">

          <h2>Ready to Debug?</h2>

          <p>
            Login to access AI-powered code analysis and debugging.
          </p>

          <form onSubmit={handleLogin}>

            <div className="input-group">

              <FaEnvelope className="icon" />

              <input
  type="email"
  placeholder="Email Address"
  value={email}
  onChange={(e) => setEmail(e.target.value)}
  required
/>

            </div>

            <div className="input-group">

  <FaLock className="icon" />

  <input
  type={showPassword ? "text" : "password"}
  placeholder="Password"
  value={password}
  onChange={(e) => setPassword(e.target.value)}
  required
/>

  <span
    className="eye-icon"
    onClick={() => setShowPassword(!showPassword)}
  >
    {showPassword ? <FaEyeSlash /> : <FaEye />}
  </span>

</div>

<div className="forgot-box">
  <a href="/forgot-password">Forgot Password?</a>
</div>
          <br/>

            <button className="login-btn">

              Login

              <FaArrowRight />

            </button>

          </form>

          <div className="register-link">

            Don't have an account?

            <Link to="/register">
              
              Register

            </Link>

          </div>

        </div>

      </div>

    </div>
  );
}

export default Login;
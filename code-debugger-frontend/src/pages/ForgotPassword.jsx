import React, { useState } from "react";
import { Link } from "react-router-dom";
import { FaEnvelope, FaArrowRight,FaLock  } from "react-icons/fa";
import "../styles/ForgotPassword.css";
import axios from "axios";

function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {

        const response = await axios.post(
            "http://localhost:8080/api/users/forgot-password",
            {
                email: email,
                password: password
            }
        );

        alert(response.data);

    } catch (error) {

    console.log(error);

    if (error.response) {

        alert("Status: " + error.response.status);

        alert("Response: " + error.response.data);

    } else if (error.request) {

        alert("No response received from backend.");

    } else {

        alert("Error: " + error.message);

    }

}
};

  return (
    <div className="forgot-page">

      {/* Background */}
      <div className="circle circle1"></div>
      <div className="circle circle2"></div>

      <div className="forgot-card">

        <h2>Forgot Password?</h2>

        <p>
          Enter your email address and we will send you a password reset link.
        </p>

        <form onSubmit={handleSubmit}>

          <div className="input-box">

            <FaEnvelope className="icon" />

            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            

          </div>
          <div className="input-box">
            <FaLock className="icon" />
    <input
        type="password"
        placeholder="Enter New Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        required
    />
</div>

          <button type="submit" className="reset-btn">
            Send Reset Link <FaArrowRight />
          </button><br/>
          <div className="back-login">
  <Link to="/login" className="back-btn">
   ← Back to Login
  </Link>
</div>

        </form>

      </div>
    </div>
  );
}

export default ForgotPassword;
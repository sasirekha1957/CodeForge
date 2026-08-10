
import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import {
  FaUser,
  FaEnvelope,
  FaLock,
  FaEye,
  FaEyeSlash,
} from "react-icons/fa";
import { FcGoogle } from "react-icons/fc";
import "../styles/Register.css";

function Register() {
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  // OTP STATES
  const [step, setStep] = useState(1);
  const [otp, setOtp] = useState("");
  const [generatedOtp, setGeneratedOtp] = useState("");

  // EMAIL STATE
  const [email, setEmail] = useState("");
  const [fullName, setFullName] = useState("");
const [password, setPassword] = useState("");
const [confirmPassword, setConfirmPassword] = useState("");

  // RESEND OTP STATES
  const [timer, setTimer] = useState(30);
  const [canResend, setCanResend] = useState(false);

  // ================= TIMER LOGIC =================
  useEffect(() => {
    let interval;

    if (step === 2 && timer > 0) {
      interval = setInterval(() => {
        setTimer((prev) => prev - 1);
      }, 1000);
    }

    if (timer === 0) {
      setCanResend(true);
      clearInterval(interval);
    }

    return () => clearInterval(interval);
  }, [step, timer]);

  // ================= SEND OTP =================
  const sendOtp = () => {
    if (!email) {
      alert("Please enter email first");
      return;
    }

    const newOtp = Math.floor(100000 + Math.random() * 900000);
    setGeneratedOtp(newOtp.toString());

    alert("Your OTP is: " + newOtp); // demo only

    setStep(2);

    // reset timer
    setTimer(30);
    setCanResend(false);
  };

  // ================= RESEND OTP =================
  const resendOtp = () => {
    const newOtp = Math.floor(100000 + Math.random() * 900000);
    setGeneratedOtp(newOtp.toString());

    alert("New OTP is: " + newOtp); // demo only

    setTimer(30);
    setCanResend(false);
  };

  // ================= VERIFY OTP =================
  const verifyOtp = (e) => {
    e.preventDefault();

    if (otp === generatedOtp) {
      alert("OTP Verified Successfully");
      setStep(3);
    } else {
      alert("Invalid OTP");
    }
  };

  // ================= REGISTER =================
 const handleRegister = async (e) => {
  e.preventDefault();

  if (step !== 3) {
    alert("Please complete OTP verification first");
    return;
  }

  if (password !== confirmPassword) {
    alert("Passwords do not match");
    return;
  }

  try {

    const response = await axios.post(
      "http://localhost:8080/api/users/register",
      {
        fullName,
        email,
        password,
      }
    );

    alert(response.data);

    navigate("/login");

  } catch (error) {

    alert("Registration Failed");

    console.log(error);

  }
};


  return (
    <div className="register-page">

      <div className="bg-circle circle1"></div>
      <div className="bg-circle circle2"></div>

      <div className="register-card">

        <div className="logo">
          <h2>CodeDebugger</h2>
          <p>Create your account</p>
        </div>

        <form onSubmit={handleRegister}>

          {/* ================= STEP 1 ================= */}
          <div className="input-box">
            <FaUser className="input-icon" />
<input
    type="text"
    placeholder="Full Name"
    value={fullName}
    onChange={(e) => setFullName(e.target.value)}
    required
/>          </div>

          <div className="input-box">
            <FaEnvelope className="input-icon" />

            <input
              type="email"
              placeholder="Email Address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          {step === 1 && (
            <button
              type="button"
              className="register-btn"
              onClick={sendOtp}
            >
              Send OTP
            </button>
          )}

          {/* ================= STEP 2 ================= */}
          {step === 2 && (
            <div className="input-box">

              <input
                type="text"
                placeholder="Enter OTP"
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
                required
              />

              <button
                type="button"
                className="register-btn"
                onClick={verifyOtp}
                style={{ marginTop: "10px" }}
              >
                Verify OTP
              </button>

              {/* RESEND OTP */}
              <div style={{ marginTop: "10px", textAlign: "center" }}>

                {canResend ? (
                  <button
                    type="button"
                    className="google-btn"
                    onClick={resendOtp}
                  >
                    Resend OTP
                  </button>
                ) : (
                  <p style={{ color: "white", fontSize: "14px" }}>
                    Resend OTP in {timer}s
                  </p>
                )}

              </div>

            </div>
          )}

          {/* ================= STEP 3 ================= */}
          {step === 3 && (
            <>
              <div className="input-box">

                <FaLock className="input-icon" />

               <input
    type={showPassword ? "text" : "password"}
    placeholder="Password"
    value={password}
    onChange={(e) => setPassword(e.target.value)}
    required
/>

                <span
                  className="eye"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? <FaEyeSlash /> : <FaEye />}
                </span>

              </div>

              <div className="input-box">

                <FaLock className="input-icon" />

                <input
    type={showConfirmPassword ? "text" : "password"}
    placeholder="Confirm Password"
    value={confirmPassword}
    onChange={(e) => setConfirmPassword(e.target.value)}
    required
/>

                <span
                  className="eye"
                  onClick={() =>
                    setShowConfirmPassword(!showConfirmPassword)
                  }
                >
                  {showConfirmPassword ? <FaEyeSlash /> : <FaEye />}
                </span>

              </div>
            </>
          )}

          {/* TERMS */}
          <div className="terms">
            <input type="checkbox" required />
            <label>I agree to the Terms & Conditions</label>
          </div>

          {step === 3 && (
            <button className="register-btn">
              Create Account
            </button>
          )}

          {/* GOOGLE LOGIN */}
          <div className="divider">
            <span>OR</span>
          </div>

          <button type="button" className="google-btn">
            <FcGoogle />
            Continue with Google
          </button>

        </form>

        <div className="bottom-text">
          Already have an account?
          <Link to="/login">Login</Link>
        </div>

      </div>
    </div>
  );
}

export default Register;
import "../styles/Landing.css";
import { useNavigate } from "react-router-dom";
import {
  FaJava,
  FaRobot,
  FaArrowRight,
  FaCheckCircle,
  FaBolt,
  FaGlobe,
} from "react-icons/fa";
function Landing() {
  const navigate = useNavigate();

  return (
    <div className="landing">

      {/* ================= HEADER ================= */}

      <header className="landing-header">

        <div className="logo" onClick={() => navigate("/")}>
  <svg
    width="42"
    height="42"
    viewBox="0 0 64 64"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M12 14L50 32L26 50L34 32L12 14Z"
      fill="none"
      stroke="#223B63"
      strokeWidth="5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M20 18L8 26"
      stroke="#223B63"
      strokeWidth="5"
      strokeLinecap="round"
    />
  </svg>

  <span className="logo-text">CODEFORGE</span>
</div>

        <button
          className="logins-btn"
          onClick={() => navigate("/login")}
        >
          Login
        </button>

      </header>

      {/* ================= HERO ================= */}

      <section className="hero">

        {/* LEFT SIDE */}

        <div className="hero-left">

          <div className="code-editor">

            <div className="editor-header">

              <div className="editor-dots">
                <span className="dot red"></span>
                <span className="dot yellow"></span>
                <span className="dot green"></span>
              </div>

              <div className="editor-language">
                <FaJava /> Java
              </div>

            </div>

            <div className="editor-body">

<pre>{`@Service
public class UserService {

    public User getUser(Long id){

        return userRepository
                .findById(id)
                .get();

    }

}`}</pre>

              <div className="runtime-error">

                <h4>❌ Runtime Error</h4>

                <p>java.util.NoSuchElementException</p>

              </div>

              <div className="ai-suggestion">

                <h4>
                  <FaRobot /> AI Suggestion
                </h4>

<pre>{`return userRepository.findById(id)
        .orElseThrow(() ->
            new UserNotFoundException(
                "User not found"
            ));
`}</pre>

              </div>

            </div>

          </div>

        </div>

        {/* RIGHT SIDE */}

        <div className="hero-right">

          <h1>
            Debug Your Code
            <br />
            Smarter Not Harder
          </h1>

          <p>
            Stop wasting time searching for errors. Let AI analyze your code,
            explain the problem, and suggest the best solution in seconds.
          </p>

          <div className="hero-features">

            <div>
              <FaCheckCircle />
              <span>AI Error Analysis</span>
            </div>

          

            <div>
              <FaCheckCircle />
              <span>Runtime Exception Detection</span>
            </div>

            <div>
              <FaCheckCircle />
              <span>Smart AI Fix Suggestions</span>
            </div>

            <div>
              <FaCheckCircle />
              <span>Multi-Language Ready</span>
            </div>

          </div>

          <div className="hero-buttons">

            <button
              className="primary-btn"
              onClick={() => navigate("/login")}
            >
              Get Started
            </button>

            <button
              className="secondary-btn"
              onClick={() => navigate("/about")}
            >
              Learn More
              <FaArrowRight />
            </button>

          </div>

        </div>

      </section>
      

      {/* ================= FEATURES ================= */}
<section className="features">

  <h2>Why Choose CodeDebugger?</h2>

  <p className="feature-subtitle">
    Powerful debugging features designed for students and developers.
  </p>

  <div className="feature-grid">

    <div className="feature-card">
      <FaRobot className="feature-icon" />
      <h3>AI Error Analysis</h3>
      <p>
        Understand the root cause of coding errors with intelligent explanations.
      </p>
    </div>

    <div className="feature-card">
      <FaCheckCircle className="feature-icon" />
      <h3>Smart Fix Suggestions</h3>
      <p>
        Receive AI-generated suggestions to fix errors and improve code quality.
      </p>
    </div>

    <div className="feature-card">
      <FaBolt className="feature-icon" />
      <h3>Fast Debugging</h3>
      <p>
        Receive AI-generated debugging suggestions within seconds.
      </p>
    </div>

    <div className="feature-card">
      <FaGlobe className="feature-icon" />
      <h3>Multi-Language Ready</h3>
      <p>
        Designed to support Java, Python, JavaScript, C++, and C.
      </p>
    </div>

  </div>

</section>

      {/* ================= HOW IT WORKS ================= */}

      <section className="how-it-works">

    <h2>How It Works</h2>

    <p className="how-subtitle">
        Debug your code in just four simple steps.
    </p>

    <div className="steps">

        <div className="step-card">
            <div className="step-number">1</div>
            <h3>Login</h3>
            <p>Sign in to access the AI Code Debugger.</p>
        </div>

        <div className="step-arrow">→</div>

        <div className="step-card">
            <div className="step-number">2</div>
            <h3>Paste Code</h3>
            <p>Paste your source code into the editor.</p>
        </div>

        <div className="step-arrow">→</div>

        <div className="step-card">
            <div className="step-number">3</div>
            <h3>Debug</h3>
            <p>Our AI analyzes compile-time and runtime errors.</p>
        </div>

        <div className="step-arrow">→</div>

        <div className="step-card">
            <div className="step-number">4</div>
            <h3>Fix Code</h3>
            <p>Get smart suggestions with detailed explanations.</p>
        </div>

    </div>

</section>


     {/* ================= CTA ================= */}

<section className="cta">

  <div className="cta-content">

    <h2>Ready to Debug Your Code?</h2>

    <p>
      Stop wasting time searching for errors. Let AI analyze your code,
      explain the problem, and suggest the best solution in seconds.
    </p>

    <div className="cta-buttons">

      <button
        className="primary-btn"
        onClick={() => navigate("/login")}
      >
        Get Started
      </button>

      <button
        className="secondary-btn"
        onClick={() => navigate("/about")}
      >
        Learn More
      </button>

    </div>

  </div>

</section>
    {/* ================= FOOTER ================= */}

<footer className="landing-footer">

  <div className="footer-container">

    <div className="footer-brand">

      <h2>CodeForge</h2>

      <p>
        AI-powered  debugging platform that helps developers detect,
        analyze, and resolve coding errors efficiently.
      </p>

    </div>

    

  </div>

  <hr />

  <p className="copyright">
    © 2026 CodeForge. All Rights Reserved.
  </p>

</footer>

    </div>
  );
}

export default Landing;
import "../styles/About.css";
import {
  FaBullseye,
  FaLightbulb,
  FaCode,
  FaLaptopCode,
  FaDatabase,
  FaServer,
  FaHistory,
} from "react-icons/fa";

function About() {
  return (
    <div className="about-page">

      {/* Header */}

      <div className="about-header">

        <h1>About CodeForge</h1>

        <p>
          Debug Smarter with Artificial Intelligence
        </p>

      </div>

      {/* Project Overview */}

      <div className="about-card">

        <h2>Project Overview</h2>

        <p>
          AI Code Debugger is a web-based application that helps programmers
          identify, analyze and understand programming errors quickly.
          The application provides AI-powered error explanations,
          suggested fixes and corrected code for multiple programming
          languages in a clean and user-friendly interface.
        </p>

      </div>

      {/* Mission & Objective */}

      <div className="about-grid">

        <div className="about-card">

          <h2>
            <FaBullseye /> Our Mission
          </h2>

          <ul>

            <li>Reduce debugging time.</li>

            <li>Improve coding efficiency.</li>

            <li>Help beginners understand errors.</li>

            <li>Provide AI-powered debugging assistance.</li>

          </ul>

        </div>

        <div className="about-card">

          <h2>
            <FaLightbulb /> Project Objective
          </h2>

          <ul>

            <li>Detect programming errors.</li>

            <li>Explain errors clearly.</li>

            <li>Generate corrected code.</li>

            <li>Improve developer productivity.</li>

          </ul>

        </div>

      </div>

      {/* Features */}

      <div className="about-card">

        <h2>
          <FaCode /> Key Features
        </h2>

        <div className="feature-grid">

          <div>✔ Multi-Language Support</div>

          <div>✔ Monaco Code Editor</div>

          <div>✔ File Upload</div>

          <div>✔ AI Error Explanation</div>

          <div>✔ Suggested Fix</div>

          <div>✔ Corrected Code</div>

          <div>✔ Copy & Download Code</div>

          <div>✔ Debug History</div>

        </div>

      </div>

      {/* Technology Stack */}

      <div className="about-card">

        <h2>
          <FaLaptopCode /> Technology Stack
        </h2>

        <div className="tech-grid">

          <div className="tech-box">

            <FaCode className="tech-icon"/>

            <h3>Frontend</h3>

            <p>React.js</p>

            <p>HTML</p>

            <p>CSS</p>

            <p>JavaScript</p>

            <p>Monaco Editor</p>

          </div>

          <div className="tech-box">

            <FaServer className="tech-icon"/>

            <h3>Backend</h3>

            <p>Java</p>

            <p>Spring Boot</p>

          </div>

          <div className="tech-box">

            <FaDatabase className="tech-icon"/>

            <h3>Database</h3>

            <p>MySQL</p>

          </div>

        </div>

      </div>

      {/* Workflow */}

      <div className="about-card">

        <h2>
          <FaHistory /> System Workflow
        </h2>

        <ol>

          <li>Select a programming language.</li>

          <li>Write or upload the source code.</li>

          <li>Click Run to execute or debug.</li>

          <li>The backend analyzes the program.</li>

          <li>AI identifies the error.</li>

          <li>Suggested fix is generated.</li>

          <li>Corrected code is displayed.</li>

          <li>The debugging session is saved in Debug History.</li>

        </ol>

      </div>

      {/* Project Information */}

      <div className="about-card">

        <h2>Project Information</h2>

        <table className="info-table">

          <tbody>

            <tr>

              <td>Project Name</td>

              <td>CodeForge</td>

            </tr>

            <tr>

              <td>Project Type</td>

              <td>Full Stack Web Application</td>

            </tr>

           

            <tr>

              <td>Developed For</td>

              <td>Mini Project</td>

            </tr>

          </tbody>

        </table>

      </div>

    </div>
  );
}

export default About; 
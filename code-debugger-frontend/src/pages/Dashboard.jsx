import { useState, useEffect } from "react";
import axios from "axios";
import "../styles/Dashboard.css";
import { useNavigate } from "react-router-dom";
import {
  FaBug,
  FaHistory,
  FaUpload,
  FaRobot,
  FaArrowRight
} from "react-icons/fa";

function Dashboard() {

  const navigate = useNavigate();
  const [historyData, setHistoryData] = useState([]);
  useEffect(() => {
    axios
        .get("http://localhost:8080/api/history")
        .then((response) => {
            setHistoryData(response.data);
        })
        .catch((error) => {
            console.log(error);
        });
}, []);
const totalDebugs = historyData.length;

// Most Used Language
const languageCount = {};

historyData.forEach((item) => {
    languageCount[item.language] = (languageCount[item.language] || 0) + 1;
});

const mostUsedLanguage =
    Object.keys(languageCount).length > 0
        ? Object.keys(languageCount).reduce((a, b) =>
              languageCount[a] > languageCount[b] ? a : b
          )
        : "None";

// Latest Debug Session
const latestDebug =
    historyData.length > 0
        ? historyData[historyData.length - 1]
        : null;

  return (

    <div className="dashboard">

      {/* Welcome Section */}

      <section className="dashboard-header">

        <h1>Welcome Back 👋</h1>

        <h2>AI-Powered Code Debugging Platform</h2>

        <p>
          Debug your code smarter with AI-generated explanations and
          intelligent fix suggestions.
        </p>

        <button
  className="start-btn"
  onClick={() => navigate("/codedebugger")}
>
  Start New Debug Session
  <FaArrowRight />
</button>

      </section>

      {/* Statistics */}

      <section className="stats">

        <div className="stat-card">

          <h3>{totalDebugs}</h3>
<p>Total Debugs</p>

        </div>

        <div className="stat-card">

          <h3 className="language-name">
  {mostUsedLanguage.charAt(0).toUpperCase() + mostUsedLanguage.slice(1)}
</h3>
<p>Most Used Language</p>

        </div>

        <div className="stat-card">

          <h3>5</h3>

          <p>Supported Languages</p>

        </div>

      </section>

      {/* Quick Actions */}

      <section className="quick-actions">

        <h2>Quick Actions</h2>

        <div className="action-grid">

          <div
            className="action-card"
            onClick={() => navigate("/codedebugger")}
          >

            <FaBug className="action-icon"/>

            <h3>Start Debugging</h3>

            <p>Analyze and fix your source code using AI.</p>

          </div>

          <div className="action-card"  onClick={() => navigate("/debughistory")}>

            <FaHistory className="action-icon"/>

            <h3>Debug History</h3>

            <p>View all previous debugging sessions.</p>

          </div>

          <div className="action-card" onClick={() => navigate("/codedebugger")}>

            <FaUpload className="action-icon"/>

            <h3>Upload Source File</h3>

           <p>Upload a source file for debugging.</p>

          </div>

        </div>

      </section>

      {/* Recent Activity */}

      <section className="recent">

        <h2>Recent Debug Activity</h2>

        <div className="recent-box">

          <FaRobot className="recent-icon"/>

          <div>

            {latestDebug ? (
    <>
        <h3>{latestDebug.language}</h3>

        <p>{latestDebug.error}</p>

        <small>{latestDebug.createdAt}</small>
    </>
) : (
    <>
        <h3>No Debug Sessions Found</h3>

        <p>
            Start your first debugging session to see your activity here.
        </p>
    </>
)}

          </div>

        </div>

      </section>

      {/* Tips */}

      <section className="tips">

        <h2>Developer Tips</h2>

        <div className="tips-box">

          <p>✔ Upload your code file or paste your source code for analysis</p>

          <p>✔ Review AI-generated explanations carefully.</p>

          <p>✔ Download the corrected code after debugging.</p>

        </div>

      </section>

    </div>

  );

}

export default Dashboard;
import { NavLink, useNavigate } from "react-router-dom";
import { FaSignOutAlt} from "react-icons/fa";
import { TbCode } from "react-icons/tb";

import "../styles/Navbar.css";

function Navbar() {

    const navigate = useNavigate();

    return (

        <nav className="navbar">

            {/* Logo */}

         <div className="navbar-logo" onClick={() => navigate("/dashboard")}>
  <svg
    width="42"
    height="42"
    viewBox="0 0 64 64"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M12 14L50 32L26 50L34 32L12 14Z"
      fill="none"
      stroke="white"
      strokeWidth="5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M20 18L8 26"
      stroke="white"
      strokeWidth="5"
      strokeLinecap="round"
    />
  </svg>

  <span className="brand-name">CODEFORGE</span>
</div>

            {/* Center Menu */}

            <ul className="navbar-links">
                 <li>
                    <NavLink to="/">Home</NavLink>
                </li>

                <li>
                    <NavLink to="/dashboard">Dashboard</NavLink>
                </li>

                <li>
                    <NavLink to="/codedebugger">Code Debugger</NavLink>
                </li>

                 <li>
                    <NavLink to="/debughistory">Debug History</NavLink>
                </li>

                <li>
                    <NavLink to="/about">About</NavLink>
                </li>

                <li>
                    <NavLink to="/faq">FAQ</NavLink>
                </li>

            </ul>

            {/* Logout */}

            <button
                className="logout-btn"
                onClick={() => navigate("/")}
            >
                <FaSignOutAlt />
                Logout
            </button>

        </nav>

    );

}

export default Navbar;
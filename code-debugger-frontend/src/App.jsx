import { Routes, Route, useLocation } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ScrollToTop from "./components/ScrollToTop";


import ForgotPassword from "./pages/ForgotPassword";
import Landing from "./pages/Landing";
import Dashboard from "./pages/Dashboard";
import About from "./pages/About";
import DebugHistory from "./pages/DebugHistory";
import FAQ from "./pages/FAQ";
import Login from "./pages/Login";
import Register from "./pages/Register";
import CodeDebugger from "./pages/CodeDebugger";

function App() {
  const location = useLocation();

  // Pages where Navbar and Footer should NOT be displayed
  const hideLayout =
    location.pathname === "/" ||
    location.pathname === "/login" ||
    location.pathname === "/register" ||
    location.pathname === "/forgot-password"

  return (
    <>
     <ScrollToTop />
      {!hideLayout && <Navbar />}
   
      <Routes>
        {/* Public Pages */}
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />

        {/* Protected Pages (We'll protect them in the next step) */}
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/about" element={<About />} />
        <Route path="/debughistory" element={<DebugHistory />} />
        <Route path="/faq" element={<FAQ />} />
        <Route path="/codedebugger" element={<CodeDebugger />} />
      </Routes>

      {!hideLayout && <Footer />}
    </>
  );
}

export default App;
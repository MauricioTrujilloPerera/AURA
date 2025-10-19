// App.jsx
import { Routes, Route, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import FooterBottom from "./components/Footer";
import "./App.css";

import Home from "./pages/Home";
import LoginRegister from "./pages/Login";
import Homepage from "./webapp/homepage";
import About from "./pages/About";
import Support from "./pages/Support";

function App() {
  const location = useLocation();
  const hideNavFooter = location.pathname.startsWith("/webapp");

  return (
    <>
      {!hideNavFooter && <Navbar />}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<LoginRegister />} />
        <Route path="/webapp/homepage" element={<Homepage />} />
        <Route path="/about" element={<About />} />
        <Route path="/support" element={<Support />} />
      </Routes>
      {!hideNavFooter && <FooterBottom />}
    </>
  );
}

export default App;
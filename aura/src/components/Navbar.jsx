import { Link, useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();

  return (
    <div className="flex justify-between items-center px-5 h-16">
      <div className="flex items-center gap-6">
        <Link to="/">
          <img
            src="/images/aura_logo_trans.png"
            alt="Aura Logo"
            className="h-10 cursor-pointer"
          />
        </Link>
        <Link
          to="/"
          className="cursor-pointer font-lemon font-extrabold hover:text-white"
        >
          Home
        </Link>
        <Link
          to="/webapp/homepage"
          className="cursor-pointer font-lemon font-extrabold hover:text-white"
        >
          Webapp
        </Link>
        <Link
          to="/about"
          className="cursor-pointer font-lemon font-extrabold hover:text-white"
        >
          About
        </Link>
        <Link
          to="/support"
          className="cursor-pointer font-lemon font-extrabold hover:text-white"
        >
          Support
        </Link>
      </div>

      {/* Right side: login */}
      <div
        className="cursor-pointer font-lemon font-extrabold hover:text-white"
        onClick={() => navigate("/login")}
      >
        Login / Sign up
      </div>
    </div>
  );
}

export default Navbar;
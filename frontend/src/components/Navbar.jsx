import { Link, useNavigate, useLocation } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("username");
    navigate("/");
  };

  const links = [
    { to: "/dashboard", label: "Dashboard" },
    { to: "/car", label: "Car" },
    { to: "/services", label: "Services" },
    { to: "/service-record", label: "Service Record" },
    { to: "/payment", label: "Payment" },
    { to: "/reports", label: "Reports" },
  ];

  return (
    <div className="w-64 h-screen bg-blue-900 text-white fixed left-0 top-0 p-5 flex flex-col">
      <h1 className="text-2xl font-bold mb-8 text-center border-b border-blue-700 pb-4">
        CRPMS 1
      </h1>

      <div className="flex flex-col gap-3 flex-1">
        {links.map((link) => (
          <Link
            key={link.to}
            to={link.to}
            className={`p-3 rounded-lg transition-colors ${
              location.pathname === link.to
                ? "bg-blue-600 font-semibold"
                : "bg-blue-800 hover:bg-blue-700"
            }`}
          >
            {link.label}
          </Link>
        ))}
      </div>

      <button
        onClick={handleLogout}
        className="mt-4 bg-red-600 hover:bg-red-700 text-white p-3 rounded-lg font-bold transition-colors"
      >
        Logout
      </button>
    </div>
  );
}

export default Navbar;

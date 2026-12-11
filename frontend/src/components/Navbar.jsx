import { useState, useEffect } from "react";
import {
  Link,
  NavLink,
  useNavigate,
} from "react-router-dom";

import {
  Menu,
  X,
  BriefcaseBusiness,
  UserCircle,
  LayoutDashboard,
  LogOut,
  PlusCircle,
  ClipboardList,
  Sparkles,
} from "lucide-react";

function getStoredUser() {
  try {
    return JSON.parse(localStorage.getItem("user")) || null;
  } catch {
    return null;
  }
}

function Navbar() {
  const navigate = useNavigate();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [user, setUser] = useState(getStoredUser);
  useEffect(() => {
  const updateUser = () => {
    setUser(getStoredUser());
  };

  window.addEventListener("authChanged", updateUser);

  return () => {
    window.removeEventListener("authChanged", updateUser);
  };
}, []);

  const token = localStorage.getItem("token");
  const isAdmin = user?.role === "admin";

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    localStorage.removeItem("resume");
    window.dispatchEvent(new Event("authChanged"));
    setUser(null);
    setMobileMenuOpen(false);
    navigate("/login", { replace: true });
  };

  const navLinkClass = ({ isActive }) =>
    `relative flex items-center gap-2 px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 ${
      isActive
        ? "text-blue-700 bg-blue-50 shadow-sm"
        : "text-slate-600 hover:text-blue-700 hover:bg-slate-50"
    }`;

  const navigationLinks = (
    <>
      <NavLink to="/jobs" className={navLinkClass}>
        <BriefcaseBusiness size={18} />
        Jobs
      </NavLink>

      {token && user && (
        <>
          {isAdmin ? (
            <>
              <NavLink to="/admin-dashboard" className={navLinkClass}>
                <LayoutDashboard size={18} />
                Dashboard
              </NavLink>

              <NavLink to="/admin-jobs" className={navLinkClass}>
                <ClipboardList size={18} />
                Manage Jobs
              </NavLink>

              <NavLink to="/create-job" className={navLinkClass}>
                <PlusCircle size={18} />
                Add Job
              </NavLink>
            </>
          ) : (
            <>
              <NavLink to="/my-applications" className={navLinkClass}>
                <ClipboardList size={18} />
                My Applications
              </NavLink>

              <NavLink to="/profile" className={navLinkClass}>
                <UserCircle size={18} />
                Profile
              </NavLink>
            </>
          )}
        </>
      )}
    </>
  );

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-slate-200/80 bg-white/90 backdrop-blur-xl shadow-[0_2px_15px_rgba(15,23,42,0.03)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="h-[76px] flex items-center justify-between gap-4">

          {/* ApplyUrJoB Brand */}
          <Link
            to="/"
            className="flex flex-col shrink-0 group"
            aria-label="ApplyUrJoB Home"
          >
            <span className="text-2xl sm:text-3xl font-extrabold tracking-tight leading-none">
              <span className="text-blue-600">Apply</span>
              <span className="text-slate-900">UrJoB</span>
              <span className="text-blue-600">.</span>
            </span>

            <span className="text-[9px] sm:text-[10px] text-slate-500 font-semibold tracking-[0.19em] mt-1">
              FIND. APPLY. GROW.
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-1">
            {navigationLinks}
          </div>

          {/* Desktop Account Actions */}
          <div className="hidden lg:flex items-center gap-4 shrink-0">
            {token && user ? (
              <>
                <div className="flex items-center gap-3 border-r border-slate-200 pr-4">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 text-white flex items-center justify-center font-bold shadow-md shadow-blue-200">
                    {user.name?.charAt(0)?.toUpperCase() || "U"}
                  </div>

                  <div>
                    <p className="text-sm font-bold text-slate-800 max-w-[120px] truncate">
                      {user.name}
                    </p>
                    <p className="text-xs text-slate-500 capitalize">
                      {user.role}
                    </p>
                  </div>
                </div>

                <button
                  onClick={logout}
                  className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-red-50 text-red-600 hover:bg-red-100 hover:text-red-700 text-sm font-semibold transition-all duration-200"
                >
                  <LogOut size={17} />
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  className="px-4 py-2.5 text-sm font-semibold text-slate-700 hover:text-blue-600 transition-colors"
                >
                  Login
                </Link>

                <Link
                  to="/register"
                  className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-bold shadow-lg shadow-blue-200/70 hover:shadow-blue-300/70 hover:-translate-y-0.5 transition-all duration-200"
                >
                  <Sparkles size={16} />
                  Get Started
                </Link>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="lg:hidden flex items-center justify-center w-10 h-10 rounded-xl text-slate-700 hover:bg-slate-100 transition-colors"
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-slate-100 py-5 animate-fade-in-up">

            {/* Mobile User Information */}
            {token && user && (
              <div className="flex items-center gap-3 mb-5 p-4 rounded-2xl bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-100">
                <div className="w-11 h-11 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 text-white flex items-center justify-center font-bold text-lg">
                  {user.name?.charAt(0)?.toUpperCase() || "U"}
                </div>

                <div>
                  <p className="font-bold text-slate-800">
                    {user.name}
                  </p>
                  <p className="text-xs text-slate-500 capitalize">
                    {user.role}
                  </p>
                </div>
              </div>
            )}

            {/* Mobile Links */}
            <div className="flex flex-col gap-2">
              {navigationLinks}
            </div>

            {/* Mobile Account Actions */}
            <div className="border-t border-slate-100 mt-5 pt-5">
              {token && user ? (
                <button
                  onClick={logout}
                  className="w-full flex justify-center items-center gap-2 bg-red-50 text-red-600 hover:bg-red-100 px-4 py-3.5 rounded-xl font-semibold transition-all"
                >
                  <LogOut size={18} />
                  Logout
                </button>
              ) : (
                <div className="flex flex-col gap-3">
                  <Link
                    to="/login"
                    className="text-center border border-slate-200 text-slate-700 hover:bg-slate-50 py-3 rounded-xl font-semibold transition-all"
                  >
                    Login
                  </Link>

                  <Link
                    to="/register"
                    className="flex justify-center items-center gap-2 text-center bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl font-bold shadow-lg shadow-blue-200 transition-all"
                  >
                    <Sparkles size={16} />
                    Get Started
                  </Link>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}

export default Navbar;

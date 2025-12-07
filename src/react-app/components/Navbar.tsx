import { Link, useLocation } from "react-router";
import { useAuth } from "@getmocha/users-service/react";
import { BarChart3, LogOut, User, Menu, X, LayoutDashboard } from "lucide-react";
import { useState } from "react";

export default function Navbar() {
  const location = useLocation();
  const { user, logout } = useAuth();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navItems = [
    { path: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
    { path: "/analytics", label: "Analytics", icon: BarChart3 },
  ];

  const isActive = (path: string) => location.pathname === path;

  const handleLogout = async () => {
    await logout();
  };

  return (
    <nav className="glassmorphism sticky top-0 z-50 shadow-soft">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link 
            to="/dashboard" 
            className="flex items-center gap-3 group"
          >
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-primary-500 to-ocean-500 rounded-xl blur-md opacity-40 group-hover:opacity-60 transition-opacity"></div>
              <img 
                src="https://mocha-cdn.com/019af7ec-842c-7058-8cb2-aa85d5b800d9/logo.png"
                alt="TimeTracker24 Logo"
                className="relative w-10 h-10 object-cover rounded-xl shadow-md group-hover:shadow-lg transition-all transform group-hover:scale-105"
              />
            </div>
            <span className="text-xl font-display font-bold bg-gradient-to-r from-primary-600 via-ocean-600 to-primary-700 bg-clip-text text-transparent hidden sm:block">
              TimeTracker24
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-2">
            {navItems.map(({ path, label, icon: Icon }) => (
              <Link
                key={path}
                to={path}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all duration-300 ${
                  isActive(path)
                    ? "bg-gradient-to-r from-primary-50 to-ocean-50 text-primary-700 shadow-sm"
                    : "text-slate-600 hover:bg-slate-50 hover:text-slate-900 hover:scale-105"
                }`}
              >
                <Icon className="w-4 h-4" />
                {label}
              </Link>
            ))}
          </div>

          {/* User Profile & Actions */}
          {user ? (
            <div className="flex items-center gap-3">
              {/* User Profile */}
              <div className="hidden sm:flex items-center gap-2.5 px-3 py-2 rounded-lg bg-gradient-to-r from-slate-50 to-slate-100 border border-slate-200 shadow-sm">
                {user.google_user_data.picture ? (
                  <img 
                    src={user.google_user_data.picture} 
                    alt={user.google_user_data.name || user.email}
                    className="w-7 h-7 rounded-full ring-2 ring-white shadow-sm"
                  />
                ) : (
                  <div className="w-7 h-7 rounded-full bg-gradient-to-r from-primary-500 to-ocean-500 flex items-center justify-center ring-2 ring-white shadow-sm">
                    <User className="w-4 h-4 text-white" />
                  </div>
                )}
                <span className="text-sm text-slate-700 font-medium max-w-[120px] truncate">
                  {user.google_user_data.given_name || user.email.split('@')[0]}
                </span>
              </div>

              {/* Logout Button */}
              <button
                onClick={handleLogout}
                className="flex items-center gap-2 px-4 py-2 rounded-lg bg-slate-100 text-slate-700 font-medium hover:bg-slate-200 transition-all duration-300 hover:scale-105 active:scale-95 shadow-sm hover:shadow"
              >
                <LogOut className="w-4 h-4" />
                <span className="hidden lg:inline">Logout</span>
              </button>

              {/* Mobile Menu Toggle */}
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="md:hidden p-2 rounded-lg hover:bg-slate-100 transition-all"
              >
                {isMobileMenuOpen ? (
                  <X className="w-5 h-5 text-slate-700" />
                ) : (
                  <Menu className="w-5 h-5 text-slate-700" />
                )}
              </button>
            </div>
          ) : (
            <Link
              to="/login"
              className="btn btn-primary shadow-glow"
            >
              <User className="w-4 h-4" />
              <span className="hidden sm:inline">Login</span>
            </Link>
          )}
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden pb-4 animate-slide-up">
            <div className="flex flex-col gap-2 pt-2 border-t border-slate-200">
              {navItems.map(({ path, label, icon: Icon }) => (
                <Link
                  key={path}
                  to={path}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`flex items-center gap-2 px-4 py-2.5 rounded-lg font-medium transition-all ${
                    isActive(path)
                      ? "bg-gradient-to-r from-primary-50 to-ocean-50 text-primary-700"
                      : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {label}
                </Link>
              ))}
              {user && (
                <div className="sm:hidden flex items-center gap-2.5 px-4 py-2.5 rounded-lg bg-gradient-to-r from-slate-50 to-slate-100 border border-slate-200 mt-2">
                  {user.google_user_data.picture ? (
                    <img 
                      src={user.google_user_data.picture} 
                      alt={user.google_user_data.name || user.email}
                      className="w-7 h-7 rounded-full ring-2 ring-white shadow-sm"
                    />
                  ) : (
                    <div className="w-7 h-7 rounded-full bg-gradient-to-r from-primary-500 to-ocean-500 flex items-center justify-center ring-2 ring-white shadow-sm">
                      <User className="w-4 h-4 text-white" />
                    </div>
                  )}
                  <span className="text-sm text-slate-700 font-medium">
                    {user.google_user_data.name || user.email}
                  </span>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}

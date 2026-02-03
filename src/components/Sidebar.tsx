import React from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { LayoutDashboard, Shield, FileText, User, LogOut, History, PlusCircle } from "lucide-react";
import { useAuth } from "../contexts/AuthContext";

const Sidebar: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { currentUser, logout } = useAuth();

  const isActive = (path: string) => location.pathname === path;

  const handleLogout = async () => {
    try {
      await logout();
      navigate('/login');
    } catch (error) {
      console.error("Failed to log out", error);
    }
  };

  const navItems = [
    { name: "Dashboard", path: "/dashboard", icon: LayoutDashboard },
    { name: "New Scan", path: "/scan/new", icon: PlusCircle },
    { name: "Scan History", path: "/scans", icon: History },
    { name: "Reports", path: "/reports", icon: FileText },
    { name: "Profile", path: "/profile", icon: User },
  ];

  return (
    <aside className="w-64 bg-black/80 backdrop-blur-xl border-r border-gray-800 h-screen flex flex-col fixed left-0 top-0 z-40">
      <div className="p-6 flex items-center gap-3">
        <div className="bg-green-900/20 p-2 rounded-lg border border-green-500/50 shadow-[0_0_15px_rgba(34,197,94,0.3)]">
          <Shield className="w-6 h-6 text-green-500" />
        </div>
        <div>
          <h1 className="logo tracking-tight leading-none text-white font-mono text-xl font-bold">VulnScanX</h1>
          <p className="text-[10px] text-green-500 font-medium tracking-wider drop-shadow-[0_0_5px_rgba(34,197,94,0.5)]">ENTERPRISE SEC</p>
        </div>
      </div>

      <nav className="flex-1 px-4 space-y-2 mt-8">
        {navItems.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all duration-300 font-mono ${
              isActive(item.path)
                ? "bg-green-500/10 text-green-500 border border-green-500/50 shadow-[0_0_10px_rgba(34,197,94,0.2)]"
                : "text-gray-400 hover:text-white hover:bg-white/5"
            }`}
          >
            <item.icon className="w-5 h-5" />
            {item.name}
          </Link>
        ))}
      </nav>

      <div className="p-4 border-t border-gray-800">
        <div className="flex items-center gap-3 px-4 py-3 rounded-lg bg-gray-900/50 border border-gray-800">
          <div className="w-8 h-8 bg-gray-800 rounded-full flex items-center justify-center border border-gray-700">
            <User className="w-4 h-4 text-gray-400" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-white truncate font-mono">{currentUser?.displayName || "Operator"}</p>
            <p className="text-xs text-gray-500 truncate font-mono">Online</p>
          </div>
          <button 
            onClick={handleLogout}
            className="p-2 hover:bg-red-900/20 hover:text-red-500 text-gray-400 rounded-lg transition-colors"
            title="Logout"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;

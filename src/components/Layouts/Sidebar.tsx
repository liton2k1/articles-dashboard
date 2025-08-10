import { NavLink, useNavigate } from "react-router";
import { useDispatch } from "react-redux";
import { logout } from "../../redux/authSlice";
import { X, Home, LogOut, FileText } from "lucide-react";

interface SidebarProps {
  sidebarOpen: boolean;
  toggleSidebar: () => void;
  onSignOut: () => void;
}

const Sidebar = ({ sidebarOpen, toggleSidebar }: SidebarProps) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const navItems = [
    { to: "/dashboard/home", icon: Home, label: "Home" },
    { to: "/dashboard/articles", icon: FileText, label: "Articles" },
    // { to: "/dashboard/addArticles", icon: Plus, label: "Add Articles" },
  ];

  const handleSignOut = () => {
    dispatch(logout());
    navigate("/");
  };

  return (
    <div
      className={`md:w-64 w-full h-full bg-[#18181B] text-white p-5 fixed top-0 left-0 z-10 transform transition-all duration-500 ease-in-out ${
        sidebarOpen ? "translate-x-0" : "-translate-x-full"
      } lg:translate-x-0 flex flex-col`}
    >
      {/* Top Section */}
      <div className="flex justify-between items-center mb-7">
        <h3 className="lg:text-2xl text-lg font-bold">Dashboard</h3>
        <button onClick={toggleSidebar} className="lg:hidden">
          <X size={24} />
        </button>
      </div>

      {/* Navigation */}
      <ul className="space-y-4 flex-grow">
        {navItems.map((item, idx) => {
          const Icon = item.icon;
          return (
            <li key={idx}>
              <NavLink
                to={item.to}
                className={({ isActive }) =>
                  isActive
                    ? "bg-[#fff] text-[#18181B] w-full p-2 rounded flex items-center"
                    : "text-white flex items-center p-2"
                }
              >
                <Icon className="mr-3" size={20} />
                {item.label}
              </NavLink>
            </li>
          );
        })}
      </ul>

      {/* Logout */}
      <button
        onClick={handleSignOut}
        className="border border-white text-white p-2 rounded flex items-center justify-center font-semibold mt-5"
      >
        <LogOut className="mr-2" size={20} />
        Logout
      </button>
    </div>
  );
};

export default Sidebar;

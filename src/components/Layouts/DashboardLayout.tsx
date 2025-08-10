import { useState } from "react";
import Sidebar from "./Sidebar";
import Header from "./Header";
import type { ReactNode } from "react";

interface DashboardLayoutProps {
  children: ReactNode;
}

const DashboardLayout = ({ children }: DashboardLayoutProps) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const toggleSidebar = () => setSidebarOpen(!sidebarOpen);

  const handleSignOut = () => {};

  return (
    <div className="min-h-screen flex flex-col lg:flex-row">
      {/* Sidebar */}
      <Sidebar
        sidebarOpen={sidebarOpen}
        toggleSidebar={toggleSidebar}
        onSignOut={handleSignOut}
      />

      {/* Content */}
      <div className="flex-1 lg:ml-64">
        <Header toggleSidebar={toggleSidebar} onSignOut={handleSignOut} />
        <div className="lg:p-10 p-5">{children}</div>
      </div>
    </div>
  );
};

export default DashboardLayout;

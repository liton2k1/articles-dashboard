import { Outlet } from "react-router";
import DashboardLayout from "./components/Layouts/DashboardLayout";


const App = () => {
  return (
    <DashboardLayout>
      <Outlet />
    </DashboardLayout>
  );
};

export default App;

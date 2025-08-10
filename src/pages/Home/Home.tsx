import { useSelector } from "react-redux";
import PerformanceGraph from "../PerformanceGraph/PerformanceGraph";
import type { RootState } from "../../redux/store";

const sampleData = [
  { date: "2025-08-01", views: 120 },
  { date: "2025-08-02", views: 90 },
  { date: "2025-08-03", views: 150 },
  { date: "2025-08-04", views: 200 },
  { date: "2025-08-05", views: 80 },
  { date: "2025-08-06", views: 220 },
  { date: "2025-08-07", views: 130 },
];

const Home = () => {
  const { role } = useSelector((state: RootState) => state.auth);
  return (
    <div>
      <h1 className="text-xl font-bold mb-4">Dashboard ({role})</h1>
      <PerformanceGraph data={sampleData} type="line" />
    </div>
  );
};
export default Home;

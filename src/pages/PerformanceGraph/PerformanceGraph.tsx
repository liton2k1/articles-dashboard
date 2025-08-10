import React, { useState, useMemo } from "react";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { Button } from "../../components/ui/button";

type ViewData = {
  date: string;
  views: number;
};

interface PerformanceGraphProps {
  data: ViewData[];
  type?: "line" | "bar";
}

const PerformanceGraph: React.FC<PerformanceGraphProps> = ({
  data,
  type = "line",
}) => {
  const [viewMode, setViewMode] = useState<"daily" | "monthly">("daily");

  const processedData = useMemo(() => {
    if (viewMode === "daily") return data;

    const monthlyData: Record<string, number> = {};
    data.forEach((item) => {
      const month = item.date.slice(0, 7);
      monthlyData[month] = (monthlyData[month] || 0) + item.views;
    });

    return Object.entries(monthlyData).map(([month, views]) => ({
      date: month,
      views,
    }));
  }, [data, viewMode]);

  return (
    <div className="bg-white p-5 rounded-md border border-gray-300">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold">Performance Graph</h2>
        <div className="flex gap-2">
          <Button
            variant={viewMode === "daily" ? "default" : "outline"}
            size="sm"
            onClick={() => setViewMode("daily")}
          >
            Daily
          </Button>
          <Button
            variant={viewMode === "monthly" ? "default" : "outline"}
            size="sm"
            onClick={() => setViewMode("monthly")}
          >
            Monthly
          </Button>
        </div>
      </div>

      <ResponsiveContainer width="100%" height={300}>
        {type === "line" ? (
          <LineChart data={processedData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="date" />
            <YAxis />
            <Tooltip />
            <Line type="monotone" dataKey="views" stroke="#4F46E5" />
          </LineChart>
        ) : (
          <BarChart data={processedData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="date" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="views" fill="#4F46E5" />
          </BarChart>
        )}
      </ResponsiveContainer>
    </div>
  );
};

export default PerformanceGraph;

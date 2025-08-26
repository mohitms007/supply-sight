import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import type { TrendChartProps } from "./types";

export const TrendChart = ({ data, isLoading }: TrendChartProps) => {
  if (isLoading) {
    return (
      <div className="w-full h-full bg-gray-100 animate-pulse rounded flex items-center justify-center">
        <div className="text-gray-400">Loading chart...</div>
      </div>
    );
  }

  if (data.length === 0) {
    return (
      <div className="w-full h-full bg-gray-50 rounded flex items-center justify-center">
        <div className="text-gray-400">
          No data available for selected period
        </div>
      </div>
    );
  }

  return (
    <ResponsiveContainer width="100%" height="100%">
      <LineChart
        data={data}
        margin={{ top: 20, right: 30, left: 20, bottom: 20 }}
      >
        <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
        <XAxis
          dataKey="day"
          tick={{ fontSize: 12, fill: "#666" }}
          tickLine={{ stroke: "#e5e7eb" }}
          axisLine={{ stroke: "#e5e7eb" }}
        />
        <YAxis
          tick={{ fontSize: 12, fill: "#666" }}
          tickLine={{ stroke: "#e5e7eb" }}
          axisLine={{ stroke: "#e5e7eb" }}
        />
        <Tooltip
          contentStyle={{
            backgroundColor: "white",
            border: "1px solid #e5e7eb",
            borderRadius: "8px",
            boxShadow:
              "0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)",
            fontSize: "14px",
          }}
          labelStyle={{ color: "#374151", fontWeight: "600" }}
        />
        <Line
          type="monotone"
          dataKey="stock"
          stroke="#3B82F6"
          strokeWidth={3}
          name="Stock"
          dot={{ fill: "#3B82F6", strokeWidth: 2, r: 5 }}
          activeDot={{
            r: 7,
            stroke: "#3B82F6",
            strokeWidth: 2,
            fill: "white",
          }}
          connectNulls={false}
        />
        <Line
          type="monotone"
          dataKey="demand"
          stroke="#F97316"
          strokeWidth={3}
          name="Demand"
          dot={{ fill: "#F97316", strokeWidth: 2, r: 5 }}
          activeDot={{
            r: 7,
            stroke: "#F97316",
            strokeWidth: 2,
            fill: "white",
          }}
          connectNulls={false}
        />
      </LineChart>
    </ResponsiveContainer>
  );
};

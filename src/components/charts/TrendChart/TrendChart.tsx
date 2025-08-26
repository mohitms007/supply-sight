import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

import { CHART_STYLES } from "@/constants/styles";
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
    <ResponsiveContainer {...CHART_STYLES.container}>
      <LineChart data={data} margin={CHART_STYLES.chart.margin}>
        <CartesianGrid {...CHART_STYLES.cartesianGrid} />
        <XAxis dataKey="day" {...CHART_STYLES.xAxis} />
        <YAxis {...CHART_STYLES.yAxis} />
        <Tooltip {...CHART_STYLES.tooltip} />
        <Line {...CHART_STYLES.lines.stock} />
        <Line {...CHART_STYLES.lines.demand} />
      </LineChart>
    </ResponsiveContainer>
  );
};

// Chart Configuration
export const CHART_STYLES = {
  container: {
    width: "100%" as const,
    height: "100%" as const,
  },

  chart: {
    margin: { top: 20, right: 30, left: 20, bottom: 20 },
  },

  cartesianGrid: {
    strokeDasharray: "3 3",
    stroke: "#f0f0f0",
  },

  xAxis: {
    tick: { fontSize: 12, fill: "#666" },
    tickLine: { stroke: "#e5e7eb" },
    axisLine: { stroke: "#e5e7eb" },
  },

  yAxis: {
    tick: { fontSize: 12, fill: "#666" },
    tickLine: { stroke: "#e5e7eb" },
    axisLine: { stroke: "#e5e7eb" },
  },

  tooltip: {
    contentStyle: {
      backgroundColor: "white",
      border: "1px solid #e5e7eb",
      borderRadius: "8px",
      boxShadow:
        "0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)",
      fontSize: "14px",
    },
    labelStyle: {
      color: "#374151",
      fontWeight: "600",
    },
  },

  lines: {
    stock: {
      type: "monotone" as const,
      dataKey: "stock",
      stroke: "#3B82F6",
      strokeWidth: 3,
      name: "Stock",
      dot: { fill: "#3B82F6", strokeWidth: 2, r: 5 },
      activeDot: {
        r: 7,
        stroke: "#3B82F6",
        strokeWidth: 2,
        fill: "white",
      },
      connectNulls: false,
    },

    demand: {
      type: "monotone" as const,
      dataKey: "demand",
      stroke: "#F97316",
      strokeWidth: 3,
      name: "Demand",
      dot: { fill: "#F97316", strokeWidth: 2, r: 5 },
      activeDot: {
        r: 7,
        stroke: "#F97316",
        strokeWidth: 2,
        fill: "white",
      },
      connectNulls: false,
    },
  },
} as const;

// Chart Theme Colors
export const CHART_COLORS = {
  PRIMARY: "#3B82F6",
  SECONDARY: "#F97316",
  SUCCESS: "#10B981",
  WARNING: "#F59E0B",
  DANGER: "#EF4444",
  GRID: "#f0f0f0",
  AXIS: "#e5e7eb",
  TEXT: "#666",
} as const;

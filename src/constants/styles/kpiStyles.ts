export const KPI_CARD_STYLES = {
  container: "grid grid-cols-1 md:grid-cols-3 gap-6 mb-8",
  card: "bg-white p-6 rounded-lg shadow",
  cardContent: "flex items-center",
  icon: "w-8 h-8",
  iconColors: {
    stock: "text-blue-600",
    demand: "text-orange-600", 
    fillRate: "text-green-600"
  },
  textContainer: "ml-4",
  label: "text-sm font-medium text-gray-600",
  value: "text-2xl font-bold text-gray-900"
} as const;

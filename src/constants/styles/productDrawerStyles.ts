export const PRODUCT_DRAWER_STYLES = {
  overlay: "fixed inset-0 z-50 flex",
  backdrop: "fixed inset-0 backdrop-blur-sm bg-opacity-50",
  container: "ml-auto w-96 bg-white h-full shadow-xl relative overflow-y-auto",
  header:
    "flex items-center justify-between p-6 border-b sticky top-0 bg-white",
  title: "text-lg font-semibold",
  closeButton: "p-2 hover:bg-gray-100 rounded",
  closeIcon: "w-5 h-5",
  content: "p-6 space-y-6",
  productInfo: {
    container: "",
    title: "font-medium text-gray-900",
    detail: "text-sm text-gray-600 mt-1",
    detailNoMargin: "text-sm text-gray-600",
  },
  metricsGrid: "grid grid-cols-2 gap-4",
  metricCard: {
    stock: "bg-blue-50 p-3 rounded-lg",
    demand: "bg-orange-50 p-3 rounded-lg",
  },
  metricLabel: {
    stock: "text-sm text-blue-600 font-medium",
    demand: "text-sm text-orange-600 font-medium",
  },
  metricValue: {
    stock: "text-2xl font-bold text-blue-900",
    demand: "text-2xl font-bold text-orange-900",
  },
  section: "border-t pt-6 space-y-4",
  sectionTitle: "font-medium text-gray-900",
  formGroup: "",
  label: "block text-sm font-medium text-gray-700 mb-1",
  input:
    "w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500",
  selectGrid: "grid grid-cols-2 gap-3",
  select:
    "w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500",
} as const;

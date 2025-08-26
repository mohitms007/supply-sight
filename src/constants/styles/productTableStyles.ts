// Product Table Styles
export const PRODUCT_TABLE_STYLES = {
  container: "bg-white rounded-lg shadow overflow-hidden",
  scrollContainer: "overflow-x-auto",
  table: "min-w-full divide-y divide-gray-200",

  header: {
    container: "bg-gray-50",
    cell: "px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider",
  },

  body: {
    container: "bg-white divide-y divide-gray-200",
    emptyRow: "px-6 py-8 text-center text-gray-500",
  },

  row: {
    base: "cursor-pointer hover:bg-gray-50 transition-colors",
    critical: "bg-red-50 hover:bg-red-100",
  },

  cell: {
    base: "px-6 py-4 whitespace-nowrap",
    productInfo: "text-sm font-medium text-gray-900",
    productId: "text-sm text-gray-500",
    text: "text-sm text-gray-900",
    textBold: "text-sm font-medium text-gray-900",
  },
} as const;

// Table configuration
export const TABLE_CONFIG = {
  SKELETON_ROWS: 5,
  COLUMNS: 6,
} as const;

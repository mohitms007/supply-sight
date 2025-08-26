import React, { useState } from "react";
import { gql } from "@apollo/client";
import { useQuery, useMutation } from "@apollo/client/react";
import {
  Search,
  ChevronDown,
  X,
  TrendingUp,
  Package,
  AlertTriangle,
  BarChart3,
} from "lucide-react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { ChartErrorBoundary } from "./components/ChartErrorBoundary";

// Types
interface Product {
  id: string;
  name: string;
  sku: string;
  warehouse: string;
  stock: number;
  demand: number;
}

interface KPI {
  totalStock: number;
  totalDemand: number;
  fillRate: number;
}

interface TrendData {
  day: string;
  stock: number;
  demand: number;
}

interface ProductsData {
  products: Product[];
}

interface WarehousesData {
  warehouses: string[];
}

interface KPIData {
  kpis: KPI;
}

interface TrendDataResponse {
  trendData: TrendData[];
}

// GraphQL Queries
const GET_PRODUCTS = gql`
  query GetProducts($search: String, $warehouse: String, $status: String) {
    products(search: $search, warehouse: $warehouse, status: $status) {
      id
      name
      sku
      warehouse
      stock
      demand
    }
  }
`;

const GET_WAREHOUSES = gql`
  query GetWarehouses {
    warehouses
  }
`;

const GET_KPIS = gql`
  query GetKPIs($range: String!) {
    kpis(range: $range) {
      totalStock
      totalDemand
      fillRate
    }
  }
`;

const GET_TREND_DATA = gql`
  query GetTrendData($range: String!) {
    trendData(range: $range) {
      day
      stock
      demand
    }
  }
`;

// Mutations
const UPDATE_DEMAND = gql`
  mutation UpdateDemand($productId: ID!, $demand: Int!) {
    updateDemand(productId: $productId, demand: $demand) {
      id
      name
      sku
      warehouse
      stock
      demand
    }
  }
`;

const TRANSFER_STOCK = gql`
  mutation TransferStock(
    $productId: ID!
    $amount: Int!
    $from: String!
    $to: String!
  ) {
    transferStock(productId: $productId, amount: $amount, from: $from, to: $to)
  }
`;

// Helper function
const getProductStatus = (product: Product): string => {
  if (product.stock > product.demand) return "Healthy";
  if (product.stock === product.demand) return "Low";
  return "Critical";
};

// Status Pill Component
const StatusPill = ({ status }: { status: string }) => {
  const configs = {
    Healthy: {
      bg: "bg-green-100",
      text: "text-green-800",
      dot: "bg-green-500",
    },
    Low: { bg: "bg-yellow-100", text: "text-yellow-800", dot: "bg-yellow-500" },
    Critical: { bg: "bg-red-100", text: "text-red-800", dot: "bg-red-500" },
  };

  const config = configs[status as keyof typeof configs];

  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${config.bg} ${config.text}`}
    >
      <span className={`w-1.5 h-1.5 rounded-full mr-1.5 ${config.dot}`}></span>
      {status}
    </span>
  );
};

// Product Drawer Component
const ProductDrawer = ({
  product,
  isOpen,
  onClose,
  warehouses,
}: {
  product: Product | null;
  isOpen: boolean;
  onClose: () => void;
  warehouses: string[];
}) => {
  const [demandValue, setDemandValue] = useState(product?.demand || 0);
  const [transferAmount, setTransferAmount] = useState(0);
  const [transferFrom, setTransferFrom] = useState("");
  const [transferTo, setTransferTo] = useState("");

  const [updateDemandMutation, { loading: updateLoading }] = useMutation(
    UPDATE_DEMAND,
    {
      refetchQueries: [GET_PRODUCTS, GET_KPIS],
    },
  );

  const [transferStockMutation, { loading: transferLoading }] =
    useMutation(TRANSFER_STOCK);

  React.useEffect(() => {
    if (product) {
      setDemandValue(product.demand);
      setTransferAmount(0);
      setTransferFrom("");
      setTransferTo("");
    }
  }, [product]);

  const handleUpdateDemand = async () => {
    if (!product) return;

    try {
      await updateDemandMutation({
        variables: { productId: product.id, demand: demandValue },
      });
      onClose();
    } catch (error) {
      console.error("Error updating demand:", error);
    }
  };

  const handleTransferStock = async () => {
    if (!product) return;

    try {
      await transferStockMutation({
        variables: {
          productId: product.id,
          amount: transferAmount,
          from: transferFrom,
          to: transferTo,
        },
      });
      onClose();
    } catch (error) {
      console.error("Error transferring stock:", error);
    }
  };

  if (!isOpen || !product) return null;

  return (
    <div className="fixed inset-0 z-50 flex">
      <div
        className="fixed inset-0 bg-black bg-opacity-50"
        onClick={onClose}
      ></div>
      <div className="ml-auto w-96 bg-white h-full shadow-xl relative overflow-y-auto">
        <div className="flex items-center justify-between p-6 border-b sticky top-0 bg-white">
          <h2 className="text-lg font-semibold">Product Details</h2>
          <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-6">
          <div>
            <h3 className="font-medium text-gray-900">{product.name}</h3>
            <p className="text-sm text-gray-600 mt-1">SKU: {product.sku}</p>
            <p className="text-sm text-gray-600">ID: {product.id}</p>
            <p className="text-sm text-gray-600">
              Warehouse: {product.warehouse}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="bg-blue-50 p-3 rounded-lg">
              <p className="text-sm text-blue-600 font-medium">Current Stock</p>
              <p className="text-2xl font-bold text-blue-900">
                {product.stock}
              </p>
            </div>
            <div className="bg-orange-50 p-3 rounded-lg">
              <p className="text-sm text-orange-600 font-medium">
                Current Demand
              </p>
              <p className="text-2xl font-bold text-orange-900">
                {product.demand}
              </p>
            </div>
          </div>

          <div className="border-t pt-6 space-y-4">
            <h4 className="font-medium text-gray-900">Update Demand</h4>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                New Demand
              </label>
              <input
                type="number"
                value={demandValue}
                onChange={(e) => setDemandValue(parseInt(e.target.value) || 0)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                min="0"
              />
            </div>
            <button
              onClick={handleUpdateDemand}
              disabled={updateLoading}
              className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 disabled:bg-blue-400 transition-colors"
            >
              {updateLoading ? "Updating..." : "Update Demand"}
            </button>
          </div>

          <div className="border-t pt-6 space-y-4">
            <h4 className="font-medium text-gray-900">Transfer Stock</h4>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Amount
              </label>
              <input
                type="number"
                value={transferAmount}
                onChange={(e) =>
                  setTransferAmount(parseInt(e.target.value) || 0)
                }
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                min="1"
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  From
                </label>
                <select
                  value={transferFrom}
                  onChange={(e) => setTransferFrom(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="">Select</option>
                  {warehouses.map((wh) => (
                    <option key={wh} value={wh}>
                      {wh}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  To
                </label>
                <select
                  value={transferTo}
                  onChange={(e) => setTransferTo(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="">Select</option>
                  {warehouses.map((wh) => (
                    <option key={wh} value={wh}>
                      {wh}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            <button
              onClick={handleTransferStock}
              disabled={
                !transferAmount ||
                !transferFrom ||
                !transferTo ||
                transferLoading
              }
              className="w-full bg-green-600 text-white py-2 px-4 rounded-md hover:bg-green-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
            >
              {transferLoading ? "Transferring..." : "Transfer Stock"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

// Loading Skeleton Components
const KPICardSkeleton = () => (
  <div className="bg-white p-6 rounded-lg shadow">
    <div className="flex items-center animate-pulse">
      <div className="w-8 h-8 bg-gray-200 rounded"></div>
      <div className="ml-4">
        <div className="h-4 bg-gray-200 rounded w-24 mb-2"></div>
        <div className="h-8 bg-gray-200 rounded w-16"></div>
      </div>
    </div>
  </div>
);

const TableRowSkeleton = () => (
  <tr>
    {Array.from({ length: 6 }).map((_, i) => (
      <td key={i} className="px-6 py-4 whitespace-nowrap">
        <div className="h-4 bg-gray-200 animate-pulse rounded"></div>
      </td>
    ))}
  </tr>
);

// Main Dashboard Component
const SupplySightDashboard = () => {
  const [dateRange, setDateRange] = useState("7d");
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedWarehouse, setSelectedWarehouse] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("All");
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  // GraphQL queries
  const {
    data: productsData,
    loading: productsLoading,
    error: productsError,
  } = useQuery<ProductsData>(GET_PRODUCTS, {
    variables: {
      search: searchTerm || undefined,
      warehouse: selectedWarehouse || undefined,
      status: selectedStatus !== "All" ? selectedStatus : undefined,
    },
  });

  const { data: warehousesData, loading: warehousesLoading } =
    useQuery<WarehousesData>(GET_WAREHOUSES);

  const { data: kpiData, loading: kpiLoading } = useQuery<KPIData>(GET_KPIS, {
    variables: { range: dateRange },
  });

  const { data: trendData, loading: trendLoading } =
    useQuery<TrendDataResponse>(GET_TREND_DATA, {
      variables: { range: dateRange },
    });

  const products = productsData?.products || [];
  const warehouses = warehousesData?.warehouses || [];
  const kpis = kpiData?.kpis;
  const trend = trendData?.trendData || [];

  // Pagination logic
  const itemsPerPage = 10;
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedProducts = products.slice(
    startIndex,
    startIndex + itemsPerPage,
  );
  const totalPages = Math.ceil(products.length / itemsPerPage);

  const handleProductClick = (product: Product) => {
    setSelectedProduct(product);
    setIsDrawerOpen(true);
  };

  // Reset pagination when filters change
  React.useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm, selectedWarehouse, selectedStatus]);

  if (productsError) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <AlertTriangle className="w-12 h-12 text-red-500 mx-auto mb-4" />
          <h2 className="text-xl font-semibold text-gray-900 mb-2">
            Connection Error
          </h2>
          <p className="text-gray-600 mb-4">
            Unable to connect to GraphQL server
          </p>
          <p className="text-sm text-gray-500">
            Make sure the server is running on port 4000
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="w-full">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center">
              <BarChart3 className="w-8 h-8 text-blue-600 mr-3" />
              <h1 className="text-2xl font-bold text-gray-900">SupplySight</h1>
            </div>
            <div className="flex items-center space-x-2">
              {["7d", "14d", "30d"].map((range) => (
                <button
                  key={range}
                  onClick={() => setDateRange(range)}
                  disabled={kpiLoading || trendLoading}
                  className={`px-3 py-1.5 text-sm font-medium rounded-full transition-colors disabled:opacity-50 ${
                    dateRange === range
                      ? "bg-blue-100 text-blue-700"
                      : "text-gray-600 hover:bg-gray-100"
                  }`}
                >
                  {range}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* KPI Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {kpiLoading ? (
            <>
              <KPICardSkeleton />
              <KPICardSkeleton />
              <KPICardSkeleton />
            </>
          ) : (
            <>
              <div className="bg-white p-6 rounded-lg shadow">
                <div className="flex items-center">
                  <Package className="w-8 h-8 text-blue-600" />
                  <div className="ml-4">
                    <p className="text-sm font-medium text-gray-600">
                      Total Stock
                    </p>
                    <p className="text-2xl font-bold text-gray-900">
                      {kpis?.totalStock?.toLocaleString() || 0}
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-white p-6 rounded-lg shadow">
                <div className="flex items-center">
                  <TrendingUp className="w-8 h-8 text-orange-600" />
                  <div className="ml-4">
                    <p className="text-sm font-medium text-gray-600">
                      Total Demand
                    </p>
                    <p className="text-2xl font-bold text-gray-900">
                      {kpis?.totalDemand?.toLocaleString() || 0}
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-white p-6 rounded-lg shadow">
                <div className="flex items-center">
                  <AlertTriangle className="w-8 h-8 text-green-600" />
                  <div className="ml-4">
                    <p className="text-sm font-medium text-gray-600">
                      Fill Rate
                    </p>
                    <p className="text-2xl font-bold text-gray-900">
                      {kpis?.fillRate?.toFixed(1) || 0}%
                    </p>
                  </div>
                </div>
              </div>
            </>
          )}
        </div>

        {/* Chart */}
        {/* Chart */}
        <div className="bg-white p-6 rounded-lg shadow mb-8">
          <h3 className="text-lg font-medium text-gray-900 mb-4">
            Stock vs Demand Trend
          </h3>
          <div className="h-64">
            {trendLoading ? (
              <div className="w-full h-full bg-gray-100 animate-pulse rounded flex items-center justify-center">
                <div className="text-gray-400">Loading chart...</div>
              </div>
            ) : trend.length === 0 ? (
              <div className="w-full h-full bg-gray-50 rounded flex items-center justify-center">
                <div className="text-gray-400">
                  No data available for selected period
                </div>
              </div>
            ) : (
              <div style={{ width: "100%", height: "100%" }}>
                <ChartErrorBoundary>
                  <ResponsiveContainer>
                    <LineChart
                      data={trend}
                      margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
                    >
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis
                        dataKey="day"
                        tick={{ fontSize: 12 }}
                        tickLine={{ stroke: "#e5e7eb" }}
                      />
                      <YAxis
                        tick={{ fontSize: 12 }}
                        tickLine={{ stroke: "#e5e7eb" }}
                      />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: "white",
                          border: "1px solid #e5e7eb",
                          borderRadius: "6px",
                          boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1)",
                        }}
                      />
                      <Line
                        type="monotone"
                        dataKey="stock"
                        stroke="#3B82F6"
                        strokeWidth={2}
                        name="Stock"
                        dot={{ fill: "#3B82F6", strokeWidth: 2, r: 4 }}
                        activeDot={{ r: 6, stroke: "#3B82F6", strokeWidth: 2 }}
                      />
                      <Line
                        type="monotone"
                        dataKey="demand"
                        stroke="#F97316"
                        strokeWidth={2}
                        name="Demand"
                        dot={{ fill: "#F97316", strokeWidth: 2, r: 4 }}
                        activeDot={{ r: 6, stroke: "#F97316", strokeWidth: 2 }}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </ChartErrorBoundary>
              </div>
            )}
          </div>
        </div>

        {/* Filters */}
        <div className="bg-white p-6 rounded-lg shadow mb-6">
          <div className="flex flex-wrap gap-4">
            <div className="flex-1 min-w-64">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="text"
                  placeholder="Search by name, SKU, or ID..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>

            <div className="relative">
              <select
                value={selectedWarehouse}
                onChange={(e) => setSelectedWarehouse(e.target.value)}
                disabled={warehousesLoading}
                className="appearance-none bg-white border border-gray-300 rounded-md px-4 py-2 pr-8 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-50"
              >
                <option value="">All Warehouses</option>
                {warehouses.map((warehouse) => (
                  <option key={warehouse} value={warehouse}>
                    {warehouse}
                  </option>
                ))}
              </select>
              <ChevronDown className="absolute right-2 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4 pointer-events-none" />
            </div>

            <div className="relative">
              <select
                value={selectedStatus}
                onChange={(e) => setSelectedStatus(e.target.value)}
                className="appearance-none bg-white border border-gray-300 rounded-md px-4 py-2 pr-8 focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="All">All Status</option>
                <option value="Healthy">Healthy</option>
                <option value="Low">Low</option>
                <option value="Critical">Critical</option>
              </select>
              <ChevronDown className="absolute right-2 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4 pointer-events-none" />
            </div>
          </div>
        </div>

        {/* Products Table */}
        <div className="bg-white rounded-lg shadow overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Product
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    SKU
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Warehouse
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Stock
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Demand
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Status
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {productsLoading ? (
                  Array.from({ length: 5 }).map((_, i) => (
                    <TableRowSkeleton key={i} />
                  ))
                ) : paginatedProducts.length === 0 ? (
                  <tr>
                    <td
                      colSpan={6}
                      className="px-6 py-8 text-center text-gray-500"
                    >
                      No products found matching your criteria
                    </td>
                  </tr>
                ) : (
                  paginatedProducts.map((product) => {
                    const status = getProductStatus(product);
                    return (
                      <tr
                        key={product.id}
                        onClick={() => handleProductClick(product)}
                        className={`cursor-pointer hover:bg-gray-50 transition-colors ${
                          status === "Critical"
                            ? "bg-red-50 hover:bg-red-100"
                            : ""
                        }`}
                      >
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div>
                            <div className="text-sm font-medium text-gray-900">
                              {product.name}
                            </div>
                            <div className="text-sm text-gray-500">
                              {product.id}
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          {product.sku}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          {product.warehouse}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                          {product.stock}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                          {product.demand}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <StatusPill status={status} />
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          {!productsLoading && products.length > 0 && (
            <div className="bg-white px-6 py-3 border-t border-gray-200 flex items-center justify-between">
              <div className="text-sm text-gray-700">
                Showing {startIndex + 1} to{" "}
                {Math.min(startIndex + itemsPerPage, products.length)} of{" "}
                {products.length} results
              </div>
              <div className="flex items-center space-x-2">
                <button
                  onClick={() =>
                    setCurrentPage((prev) => Math.max(prev - 1, 1))
                  }
                  disabled={currentPage === 1}
                  className="px-3 py-1 border border-gray-300 rounded-md text-sm disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50 transition-colors"
                >
                  Previous
                </button>
                <span className="text-sm text-gray-700">
                  Page {currentPage} of {totalPages}
                </span>
                <button
                  onClick={() =>
                    setCurrentPage((prev) => Math.min(prev + 1, totalPages))
                  }
                  disabled={currentPage === totalPages}
                  className="px-3 py-1 border border-gray-300 rounded-md text-sm disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50 transition-colors"
                >
                  Next
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Product Detail Drawer */}
      <ProductDrawer
        product={selectedProduct}
        isOpen={isDrawerOpen}
        onClose={() => setIsDrawerOpen(false)}
        warehouses={warehouses}
      />
    </div>
  );
};

export default SupplySightDashboard;

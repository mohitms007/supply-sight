import { useState, useEffect } from "react";
import { useQuery } from "@apollo/client/react";
import { AlertTriangle } from "lucide-react";

import { Header } from "@/components/dashboard/Header";
import { KPICards } from "@/components/dashboard/KPICards";
import { TrendChart } from "@/components/charts/TrendChart";
import { ProductFilters } from "@/components/dashboard/ProductFilters";
import { ProductTable } from "@/components/dashboard/ProductTable";
import { ProductDrawer } from "@/components/dashboard/ProductDrawer";

import {
  GET_PRODUCTS,
  GET_WAREHOUSES,
  GET_KPIS,
  GET_TREND_DATA,
} from "@/graphql/queries";

import type {
  Product,
  ProductsData,
  WarehousesData,
  KPIData,
  TrendDataResponse,
} from "@/types";

import { usePagination } from "@/hooks/usePagination";
import {
  DATE_RANGES,
  PAGINATION_CONFIG,
  type DateRangeValues,
} from "@/constants";
import { ChartErrorBoundary } from "@/components/errorBoundary/ChartErrorBoundary";

const SupplySightDashboard = () => {
  // State management
  const [dateRange, setDateRange] = useState<DateRangeValues>(
    DATE_RANGES.SEVEN_DAYS
  );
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

  // Derived state
  const products = productsData?.products || [];
  const warehouses = warehousesData?.warehouses || [];
  const kpis = kpiData?.kpis;
  const trend = trendData?.trendData || [];

  // Pagination using custom hook
  const { totalPages, startIndex, endIndex } = usePagination({
    totalItems: products.length,
    itemsPerPage: PAGINATION_CONFIG.ITEMS_PER_PAGE,
    currentPage,
  });

  const paginatedProducts = products.slice(startIndex, endIndex);

  // Event handlers
  const handleProductClick = (product: Product) => {
    setSelectedProduct(product);
    setIsDrawerOpen(true);
  };

  const handleDateRangeChange = (range: DateRangeValues) => {
    setDateRange(range);
  };

  const handleCloseDrawer = () => {
    setIsDrawerOpen(false);
  };

  // Reset pagination when filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm, selectedWarehouse, selectedStatus]);

  // Error state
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
      {/* Header Component */}
      <Header
        dateRange={dateRange}
        onDateRangeChange={handleDateRangeChange}
        isLoading={kpiLoading || trendLoading}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* KPI Cards Component */}
        <KPICards kpis={kpis} isLoading={kpiLoading} />

        {/* Chart Component */}
        <div className="bg-white p-6 rounded-lg shadow mb-8">
          <h3 className="text-lg font-medium text-gray-900 mb-4">
            Stock vs Demand Trend
          </h3>
          <div style={{ width: "100%", height: "400px" }}>
            <ChartErrorBoundary>
              <TrendChart data={trend} isLoading={trendLoading} />
            </ChartErrorBoundary>
          </div>
        </div>

        {/* Filters Component */}
        <ProductFilters
          searchTerm={searchTerm}
          onSearchChange={setSearchTerm}
          selectedWarehouse={selectedWarehouse}
          onWarehouseChange={setSelectedWarehouse}
          selectedStatus={selectedStatus}
          onStatusChange={setSelectedStatus}
          warehouses={warehouses}
          isLoadingWarehouses={warehousesLoading}
        />

        {/* Products Table Component */}
        <ProductTable
          products={paginatedProducts}
          isLoading={productsLoading}
          onProductClick={handleProductClick}
          pagination={{
            currentPage,
            totalPages,
            totalItems: products.length,
            itemsPerPage: PAGINATION_CONFIG.ITEMS_PER_PAGE,
            startIndex,
            endIndex,
            onPageChange: setCurrentPage,
          }}
        />
      </div>

      {/* Product Drawer Component */}
      <ProductDrawer
        product={selectedProduct}
        isOpen={isDrawerOpen}
        onClose={handleCloseDrawer}
        warehouses={warehouses}
      />
    </div>
  );
};

export default SupplySightDashboard;

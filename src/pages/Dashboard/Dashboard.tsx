import React, { useState, useEffect } from "react";
import { useQuery } from "@apollo/client/react";
import { AlertTriangle } from "lucide-react";
import type {
  KPIData,
  Product,
  ProductsData,
  TrendDataResponse,
  WarehousesData,
} from "@/types";
import {
  GET_KPIS,
  GET_PRODUCTS,
  GET_TREND_DATA,
  GET_WAREHOUSES,
} from "@/graphql/queries";
import { usePagination } from "@/hooks/usePagination";
import { ProductTable } from "@/components/dashboard/ProductTable/ProductTable";
import { ProductDrawer } from "@/components/dashboard/ProductDrawer/ProductDrawer";
import { ProductFilters } from "@/components/dashboard/ProductFilters/ProductFilters";
import { TrendChart } from "@/components/charts/TrendChart";
import { KPICards } from "@/components/dashboard/KPICards/KPICards";
import { Header } from "@/components/dashboard/Header";

export const Dashboard: React.FC = () => {
  // State management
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

  // Derived state
  const products = productsData?.products || [];
  const warehouses = warehousesData?.warehouses || [];
  const kpis = kpiData?.kpis;
  const trend = trendData?.trendData || [];

  // Pagination
  const itemsPerPage = 10;
  const { totalPages, startIndex, endIndex } = usePagination({
    totalItems: products.length,
    itemsPerPage,
    currentPage,
  });

  const paginatedProducts = products.slice(startIndex, endIndex);

  // Event handlers
  const handleProductClick = (product: Product) => {
    setSelectedProduct(product);
    setIsDrawerOpen(true);
  };

  const handleDateRangeChange = (range: string) => {
    setDateRange(range);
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
      <Header
        dateRange={dateRange}
        onDateRangeChange={handleDateRangeChange}
        isLoading={kpiLoading || trendLoading}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <KPICards kpis={kpis} isLoading={kpiLoading} />

        <div className="bg-white p-6 rounded-lg shadow mb-8">
          <h3 className="text-lg font-medium text-gray-900 mb-4">
            Stock vs Demand Trend
          </h3>
          <div style={{ width: "100%", height: "400px" }}>
            <TrendChart data={trend} isLoading={trendLoading} />
          </div>
        </div>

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

        <ProductTable
          products={paginatedProducts}
          isLoading={productsLoading}
          onProductClick={handleProductClick}
          pagination={{
            currentPage,
            totalPages,
            totalItems: products.length,
            itemsPerPage,
            startIndex,
            endIndex,
            onPageChange: setCurrentPage,
          }}
        />
      </div>

      <ProductDrawer
        product={selectedProduct}
        isOpen={isDrawerOpen}
        onClose={() => setIsDrawerOpen(false)}
        warehouses={warehouses}
      />
    </div>
  );
};

export default Dashboard;

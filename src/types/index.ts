// Core entities
export interface Product {
  id: string;
  name: string;
  sku: string;
  warehouse: string;
  stock: number;
  demand: number;
}

export interface KPI {
  totalStock: number;
  totalDemand: number;
  fillRate: number;
}

export interface TrendData {
  day: string;
  stock: number;
  demand: number;
}

// GraphQL response types
export interface ProductsData {
  products: Product[];
}

export interface WarehousesData {
  warehouses: string[];
}

export interface KPIData {
  kpis: KPI;
}

export interface TrendDataResponse {
  trendData: TrendData[];
}

// Component prop types
export interface PaginationData {
  currentPage: number;
  totalPages: number;
  totalItems: number;
  itemsPerPage: number;
  startIndex: number;
  endIndex: number;
  onPageChange: (page: number) => void;
}

export interface FilterState {
  searchTerm: string;
  selectedWarehouse: string;
  selectedStatus: string;
}

// Enums and constants
export type ProductStatus = "Healthy" | "Low" | "Critical";
export type DateRange = "7d" | "14d" | "30d";

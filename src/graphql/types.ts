export interface Product {
  id: string;
  name: string;
  sku: string;
  warehouse: string;
  stock: number;
  demand: number;
}

export interface ProductsData {
  products: Product[];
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

export interface ProductFilters {
  search?: string;
  warehouse?: string;
  status?: string;
}

export interface MutationArgs {
  productId: string;
  demand?: number;
  amount?: number;
  from?: string;
  to?: string;
}

export interface WarehouseArgs {
  warehouseCheckDate?: string;
}

import type { PaginationData, Product } from "@/types";

export interface ProductTableProps {
  products: Product[];
  isLoading: boolean;
  onProductClick: (product: Product) => void;
  pagination: PaginationData;
}

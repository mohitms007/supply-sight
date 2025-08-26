import type { Product, ProductStatus } from "@/types";

export const getProductStatus = (product: Product): ProductStatus => {
  if (product.stock > product.demand) return "Healthy";
  if (product.stock === product.demand) return "Low";
  return "Critical";
};

export const formatNumber = (num: number): string => {
  return num.toLocaleString();
};
